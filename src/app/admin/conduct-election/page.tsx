'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import { db, type Candidate } from '@/lib/in-memory-db'
import { Checkbox } from '@/components/ui/checkbox'

export default function ConductElectionPage() {
  const { toast } = useToast()
  const allCandidates = db.getCandidates()

  const [electionName, setElectionName] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([])

  const handleSelectCandidate = (candidateId: string) => {
    setSelectedCandidates((prev) =>
      prev.includes(candidateId)
        ? prev.filter((id) => id !== candidateId)
        : [...prev, candidateId]
    )
  }

  const handleConductElection = () => {
    if (!electionName || !startTime || !endTime || selectedCandidates.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please fill out all fields and select at least one candidate.',
      })
      return
    }

    db.addElection({
      id: `elec_${Date.now()}`,
      name: electionName,
      startTime,
      endTime,
      candidates: selectedCandidates,
    })

    toast({
      title: 'Election Created',
      description: `The "${electionName}" election has been scheduled.`,
    })

    // Clear form
    setElectionName('')
    setStartTime('')
    setEndTime('')
    setSelectedCandidates([])
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conduct an Election</CardTitle>
        <CardDescription>
          Configure and start a new election.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="election-name">Election Name</Label>
          <Input
            id="election-name"
            placeholder="e.g., Presidential Election 2024"
            value={electionName}
            onChange={(e) => setElectionName(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="start-time">Start Time</Label>
            <Input
              id="start-time"
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="end-time">End Time</Label>
            <Input
              id="end-time"
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-4">
          <Label>Select Candidates</Label>
          {allCandidates.length > 0 ? (
            <Card className="p-4">
              <div className="space-y-3">
                {allCandidates.map((candidate) => (
                  <div key={candidate.id} className="flex items-center gap-3">
                    <Checkbox
                      id={`candidate-${candidate.id}`}
                      checked={selectedCandidates.includes(candidate.id)}
                      onCheckedChange={() => handleSelectCandidate(candidate.id)}
                    />
                    <Label htmlFor={`candidate-${candidate.id}`} className="font-normal">
                      {candidate.name} ({candidate.email})
                    </Label>
                  </div>
                ))}
              </div>
            </Card>
          ) : (
            <p className="text-sm text-muted-foreground">
              No candidates found. Please add candidates in the "Candidate Details" page first.
            </p>
          )}
        </div>

        <Button onClick={handleConductElection} disabled={allCandidates.length === 0}>
          Conduct Election
        </Button>
      </CardContent>
    </Card>
  )
}
