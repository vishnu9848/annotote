'use client'

import { useState, useMemo, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { db, type Election, type Candidate } from '@/lib/in-memory-db'
import { CheckCircle2 } from 'lucide-react'

export default function VotePage() {
  const { toast } = useToast()
  const elections = useMemo(() => db.getElections(), [])
  const candidates = useMemo(() => db.getCandidates(), [])

  const [voterId, setVoterId] = useState<string | null>(null)
  const [selectedElectionId, setSelectedElectionId] = useState<string | null>(
    null
  )
  const [selectedCandidateId, setSelectedCandidateId] = useState<string | null>(
    null
  )
  // We need a way to force a re-render when a vote is cast
  const [voteCount, setVoteCount] = useState(0)

  useEffect(() => {
    // This runs on the client-side
    const id = localStorage.getItem('voterId')
    setVoterId(id)
  }, [])

  const selectedElection = useMemo(() => {
    if (!selectedElectionId) return null
    return elections.find((e) => e.id === selectedElectionId) || null
  }, [selectedElectionId, elections])

  const electionCandidates = useMemo(() => {
    if (!selectedElection) return []
    return selectedElection.candidates
      .map((candidateId) => candidates.find((c) => c.id === candidateId))
      .filter((c): c is Candidate => !!c)
  }, [selectedElection, candidates])

  const hasVoted = useMemo(() => {
    if (!voterId || !selectedElectionId) return false
    // The voteCount dependency forces this to re-evaluate when a vote is cast
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    voteCount
    return db.hasVoterVoted(voterId, selectedElectionId)
  }, [voterId, selectedElectionId, voteCount])

  const handleCastVote = () => {
    if (!selectedElection || !selectedCandidateId || !voterId) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description:
          'Please select an election and a candidate, and ensure you are logged in.',
      })
      return
    }

    const selectedCandidate = candidates.find(
      (c) => c.id === selectedCandidateId
    )

    db.addVote({
      voterId,
      electionId: selectedElection.id,
      candidateId: selectedCandidateId,
    })

    toast({
      title: 'Vote Cast Successfully!',
      description: `Your vote for ${selectedCandidate?.name} in the "${selectedElection.name}" election has been recorded.`,
    })

    // Force a re-render to update the 'hasVoted' status
    setVoteCount((c) => c + 1)
    setSelectedCandidateId(null)
  }

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Cast Your Vote</CardTitle>
          <CardDescription>
            Select an election and choose your candidate. Your vote is secure and
            anonymous.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="election-select">Select an Election</Label>
            <Select
              onValueChange={(value) => {
                setSelectedElectionId(value)
                setSelectedCandidateId(null) // Reset candidate on new election
              }}
              value={selectedElectionId || ''}
            >
              <SelectTrigger id="election-select">
                <SelectValue placeholder="Choose an election..." />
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

          {selectedElection && (
            <div>
              {hasVoted ? (
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-green-500 bg-green-50 p-8 text-center dark:bg-green-900/20">
                  <CheckCircle2 className="h-16 w-16 text-green-600 dark:text-green-500" />
                  <h3 className="mt-4 text-2xl font-bold text-foreground">
                    Vote Submitted!
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    You have already cast your vote for the "
                    {selectedElection.name}" election.
                  </p>
                </div>
              ) : (
                <>
                  <Label className="text-lg font-semibold">
                    Candidates for "{selectedElection.name}"
                  </Label>
                  <Card className="mt-2 p-4">
                    {electionCandidates.length > 0 ? (
                      <RadioGroup
                        value={selectedCandidateId || ''}
                        onValueChange={setSelectedCandidateId}
                        className="space-y-2"
                      >
                        {electionCandidates.map((candidate) => (
                          <div
                            key={candidate.id}
                            className="flex items-center space-x-2"
                          >
                            <RadioGroupItem
                              value={candidate.id}
                              id={candidate.id}
                            />
                            <Label
                              htmlFor={candidate.id}
                              className="font-normal"
                            >
                              {candidate.name}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No candidates found for this election.
                      </p>
                    )}
                  </Card>
                </>
              )}
            </div>
          )}
        </CardContent>
        {selectedElection && !hasVoted && (
          <CardFooter>
            <Button onClick={handleCastVote} disabled={!selectedCandidateId}>
              Cast Your Vote
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}
