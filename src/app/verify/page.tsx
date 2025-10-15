'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

type VerificationStatus = 'idle' | 'loading' | 'success' | 'error'

export default function VerifyPage() {
  const [voteId, setVoteId] = useState('')
  const [status, setStatus] = useState<VerificationStatus>('idle')

  const handleVerification = (e: React.FormEvent) => {
    e.preventDefault()
    if (!voteId) return
    setStatus('loading')
    // Simulate API call
    setTimeout(() => {
      if (voteId.includes('error')) {
        setStatus('error')
      } else {
        setStatus('success')
      }
    }, 1500)
  }

  return (
    <div className="container mx-auto max-w-2xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Verify Your Vote
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Ensure your vote was cast and recorded correctly on the blockchain.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Vote Verification</CardTitle>
          <CardDescription>
            Enter your unique Vote ID or Transaction Hash to verify its status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleVerification} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="vote-id">Vote ID / Transaction Hash</Label>
              <Input
                id="vote-id"
                placeholder="0xabc... or unique-vote-id"
                value={voteId}
                onChange={(e) => setVoteId(e.target.value)}
                disabled={status === 'loading'}
              />
            </div>
            <Button type="submit" className="w-full" disabled={status === 'loading' || !voteId}>
              {status === 'loading' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Verify
            </Button>
          </form>

          {status !== 'idle' && (
            <div className="mt-6">
              {status === 'success' && (
                <Alert variant="default" className="border-green-500 bg-green-500/10 text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <AlertTitle>Verification Successful</AlertTitle>
                  <AlertDescription>
                    Your vote has been successfully found and verified on the blockchain.
                  </AlertDescription>
                </Alert>
              )}
              {status === 'error' && (
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertTitle>Verification Failed</AlertTitle>
                  <AlertDescription>
                    Could not find a vote with the provided ID. Please check the ID and try again.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
