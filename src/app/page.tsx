'use client'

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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ShieldCheck } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useToast } from '@/hooks/use-toast'

export default function LoginPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [voterId, setVoterId] = useState('')
  const [voterPassword, setVoterPassword] = useState('')
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')

  const handleVoterLogin = () => {
    if (voterId && voterPassword) {
      router.push('/voter/dashboard')
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Please enter your Voter ID and Password.',
      })
    }
  }

  const handleAdminLogin = () => {
    if (adminEmail && adminPassword) {
      router.push('/admin/dashboard')
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Please enter your Email and Password.',
      })
    }
  }

  return (
    <div className="container mx-auto flex h-full items-center justify-center">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <ShieldCheck className="mx-auto h-12 w-12 text-primary" />
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Welcome to AnonVote
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Secure and Anonymous Voting Platform
          </p>
        </div>
        <Tabs defaultValue="voter" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="voter">Voter Login</TabsTrigger>
            <TabsTrigger value="admin">Admin Login</TabsTrigger>
          </TabsList>
          <TabsContent value="voter">
            <Card>
              <CardHeader>
                <CardTitle>Voter Sign In</CardTitle>
                <CardDescription>
                  Enter your credentials to cast your vote.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="voter-id">Voter ID</Label>
                  <Input
                    id="voter-id"
                    placeholder="Your unique voter ID"
                    value={voterId}
                    onChange={(e) => setVoterId(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="voter-password">Password</Label>
                  <Input
                    id="voter-password"
                    type="password"
                    value={voterPassword}
                    onChange={(e) => setVoterPassword(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  onClick={handleVoterLogin}
                >
                  Sign In as Voter
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="admin">
            <Card>
              <CardHeader>
                <CardTitle>Administrator Sign In</CardTitle>
                <CardDescription>
                  Access the admin dashboard to manage elections.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Email</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="admin@example.com"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  onClick={handleAdminLogin}
                >
                  Sign In as Admin
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
