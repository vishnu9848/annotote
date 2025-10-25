'use client'

import { useState, useMemo } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  db,
  type Election,
  type Candidate,
  type Vote,
  type User,
} from '@/lib/in-memory-db'
import { Download, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'

type ElectionResult = {
  candidate: Candidate
  voteCount: number
}

export default function VotingResultsPage() {
  const { toast } = useToast()
  const [selectedElectionId, setSelectedElectionId] = useState<string | null>(
    null
  )
  const [isOtpDialogOpen, setIsOtpDialogOpen] = useState(false)
  const [otp, setOtp] = useState('')
  const MOCK_OTP = '123456' // In a real app, this would be generated and sent

  const elections = useMemo(() => db.getElections(), [])
  const candidates = useMemo(() => db.getCandidates(), [])
  const votes = useMemo(() => db.getVotes(), [])
  const voters = useMemo(() => db.getVoters(), [])

  const selectedElection = useMemo(() => {
    if (!selectedElectionId) return null
    return elections.find((e) => e.id === selectedElectionId) || null
  }, [selectedElectionId, elections])

  const electionResults = useMemo((): ElectionResult[] => {
    if (!selectedElection) return []

    const electionVotes = votes.filter(
      (v) => v.electionId === selectedElection.id
    )
    const voteCounts = new Map<string, number>()

    electionVotes.forEach((vote) => {
      voteCounts.set(
        vote.candidateId,
        (voteCounts.get(vote.candidateId) || 0) + 1
      )
    })

    return selectedElection.candidates
      .map((candidateId) => {
        const candidate = candidates.find((c) => c.id === candidateId)
        if (!candidate) return null
        return {
          candidate,
          voteCount: voteCounts.get(candidateId) || 0,
        }
      })
      .filter((r): r is ElectionResult => r !== null)
      .sort((a, b) => b.voteCount - a.voteCount) // Sort by vote count desc
  }, [selectedElection, votes, candidates])

  const totalVotes = useMemo(
    () => electionResults.reduce((sum, result) => sum + result.voteCount, 0),
    [electionResults]
  )

  const winner = useMemo(() => {
    if (!selectedElection || new Date() < new Date(selectedElection.endTime)) {
      return null // Election not ended yet
    }
    if (electionResults.length === 0) return null

    const maxVotes = electionResults[0].voteCount
    if (maxVotes === 0) return null // No votes cast

    const winners = electionResults.filter(
      (result) => result.voteCount === maxVotes
    )

    // Handle a tie
    if (winners.length > 1) {
      return { name: 'Tie', isTie: true, winners: winners }
    }

    return { name: winners[0].candidate.name, isTie: false, winners: winners }
  }, [selectedElection, electionResults])

  const generateCsvContent = () => {
    if (!selectedElection) return ''

    const headers = ['voterId', 'voterEmail', 'votedForCandidate']
    const electionVotes = votes.filter(
      (v) => v.electionId === selectedElection.id
    )

    const rows = electionVotes.map((vote) => {
      const voter = voters.find((v) => v.voterId === vote.voterId)
      const candidate = candidates.find((c) => c.id === vote.candidateId)
      return [
        vote.voterId,
        voter?.email || 'N/A',
        candidate?.name || 'Unknown',
      ].join(',')
    })

    return [headers.join(','), ...rows].join('\n')
  }

  const handleDownload = () => {
    if (otp !== MOCK_OTP) {
      toast({
        variant: 'destructive',
        title: 'Invalid OTP',
        description: 'The OTP you entered is incorrect.',
      })
      return
    }

    const csvContent = generateCsvContent()
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute(
      'download',
      `election_results_${selectedElection?.name.replace(/ /g, '_')}.csv`
    )
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: 'Download Started',
      description: 'The election results are being downloaded.',
    })

    setIsOtpDialogOpen(false)
    setOtp('')
  }

  return (
    <>
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Voting Results</CardTitle>
            <CardDescription>
              View the results of ongoing and completed elections.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="election-select">Select an Election</Label>
              <Select
                onValueChange={setSelectedElectionId}
                value={selectedElectionId || ''}
              >
                <SelectTrigger id="election-select">
                  <SelectValue placeholder="Choose an election to see results..." />
                </SelectTrigger>
                <SelectContent>
                  {elections.length > 0 ? (
                    elections.map((election) => (
                      <SelectItem key={election.id} value={election.id}>
                        {election.name}
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="no-elections" disabled>
                      No elections available
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {selectedElection && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Results for "{selectedElection.name}"</CardTitle>
                  <CardDescription className="mt-1">
                    {totalVotes} vote(s) cast so far.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {winner ? (
                    <Badge variant="destructive">Completed</Badge>
                  ) : (
                    <Badge variant="secondary">In Progress</Badge>
                  )}
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsOtpDialogOpen(true)}
                  >
                    <Download className="h-4 w-4" />
                    <span className="sr-only">Download Results</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Candidate</TableHead>
                    <TableHead className="w-[150px] text-right">
                      Votes
                    </TableHead>
                    <TableHead className="w-[100px] text-right">
                      Share
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {electionResults.length > 0 ? (
                    electionResults.map((result) => (
                      <TableRow key={result.candidate.id}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {result.candidate.name}
                            {winner &&
                              winner.winners.some(
                                (w) => w.candidate.id === result.candidate.id
                              ) && (
                                <Trophy className="h-5 w-5 text-yellow-500" />
                              )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          {result.voteCount}
                        </TableCell>
                        <TableCell className="space-y-2 text-right">
                          <Progress
                            value={
                              totalVotes > 0
                                ? (result.voteCount / totalVotes) * 100
                                : 0
                            }
                          />
                          <span className="text-xs text-muted-foreground">
                            {totalVotes > 0
                              ? ((result.voteCount / totalVotes) * 100).toFixed(
                                  1
                                )
                              : '0.0'}
                            %
                          </span>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center">
                        No votes have been cast yet for this election.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
              {winner && (
                <div className="mt-6 flex flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-6 text-center">
                  <Trophy className="h-12 w-12 text-yellow-500" />
                  <h3 className="mt-4 text-2xl font-bold">Election Over</h3>
                  {winner.isTie ? (
                    <p className="mt-2 text-lg text-muted-foreground">
                      It's a tie between{' '}
                      {winner.winners
                        .map((w) => w.candidate.name)
                        .join(' and ')}
                      !
                    </p>
                  ) : (
                    <p className="mt-2 text-lg text-muted-foreground">
                      The winner is{' '}
                      <span className="font-bold text-foreground">
                        {winner.name}
                      </span>
                      !
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
      <Dialog open={isOtpDialogOpen} onOpenChange={setIsOtpDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Enter One-Time Password (OTP)</DialogTitle>
            <DialogDescription>
              An OTP has been sent to your registered email address. Please
              enter it below to download the results. (Hint: It's 123456)
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="otp" className="text-right">
                OTP
              </Label>
              <Input
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="col-span-3"
                placeholder="Enter 6-digit OTP"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsOtpDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleDownload}>Verify & Download</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
