'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { db, type Election, type Candidate } from '@/lib/in-memory-db'
import { useMemo } from 'react'

export default function CurrentElectionPage() {
  const elections = useMemo(() => db.getElections(), [])
  const candidates = useMemo(() => db.getCandidates(), [])

  const getCandidateById = (id: string): Candidate | undefined => {
    return candidates.find((c) => c.id === id)
  }

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Current Elections</CardTitle>
          <CardDescription>
            Here are the elections currently being conducted.
          </CardDescription>
        </CardHeader>
      </Card>

      {elections.length > 0 ? (
        elections.map((election) => (
          <Card key={election.id}>
            <CardHeader>
              <CardTitle>{election.name}</CardTitle>
              <CardDescription>
                Runs from {new Date(election.startTime).toLocaleString()} to{' '}
                {new Date(election.endTime).toLocaleString()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <h4 className="mb-4 font-semibold">Candidates:</h4>
              <ul className="list-disc space-y-2 pl-5">
                {election.candidates.map((candidateId) => {
                  const candidate = getCandidateById(candidateId)
                  return (
                    <li key={candidateId}>
                      {candidate ? candidate.name : 'Unknown Candidate'}
                    </li>
                  )
                })}
              </ul>
            </CardContent>
          </Card>
        ))
      ) : (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              There are no current elections.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
