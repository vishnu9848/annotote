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

  // State to store users in memory
  const [registeredVoters, setRegisteredVoters] = useState([
    { voterId: 'voter', password: 'password', email: 'voter@example.com' },
  ])

  // Login States
  const [voterId, setVoterId] = useState('')
  const [voterPassword, setVoterPassword] = useState('')
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')

  // Registration States
  const [isRegistering, setIsRegistering] = useState(false)
  const [newVoterId, setNewVoterId] = useState('')
  const [newVoterEmail, setNewVoterEmail] = useState('')
  const [newVoterPassword, setNewVoterPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleVoterLogin = () => {
    if (!voterId || !voterPassword) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Please enter your Voter ID and Password.',
      })
      return
    }

    const voter = registeredVoters.find((v) => v.voterId === voterId)

    if (voter && voter.password === voterPassword) {
      router.push('/voter/dashboard')
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Invalid Voter ID or Password.',
      })
    }
  }

  const handleAdminLogin = () => {
    if (adminEmail && adminPassword) {
      // Dummy validation for now
      if (adminEmail === 'admin@example.com' && adminPassword === 'password') {
        router.push('/admin/dashboard')
      } else {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: 'Invalid email or password.',
        })
      }
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Please enter your Email and Password.',
      })
    }
  }

  const handleRegister = () => {
    if (
      !newVoterId ||
      !newVoterEmail ||
      !newVoterPassword ||
      !confirmPassword
    ) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'Please fill out all fields.',
      })
      return
    }
    if (newVoterPassword !== confirmPassword) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'Passwords do not match.',
      })
      return
    }

    if (registeredVoters.find((v) => v.voterId === newVoterId)) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'This Voter ID is already taken.',
      })
      return
    }

    // Add new user to our in-memory list
    setRegisteredVoters([
      ...registeredVoters,
      {
        voterId: newVoterId,
        password: newVoterPassword,
        email: newVoterEmail,
      },
    ])

    toast({
      title: 'Registration Successful',
      description: 'You can now log in with your new credentials.',
    })
    setIsRegistering(false)
    // Clear registration form
    setNewVoterId('')
    setNewVoterEmail('')
    setNewVoterPassword('')
    setConfirmPassword('')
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
            <TabsTrigger value="voter">Voter</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>
          <TabsContent value="voter">
            <Card>
              {isRegistering ? (
                <>
                  <CardHeader>
                    <CardTitle>Create Voter Account</CardTitle>
                    <CardDescription>
                      Enter your details to create a new account.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="new-voter-id">Voter ID</Label>
                      <Input
                        id="new-voter-id"
                        placeholder="Choose a unique voter ID"
                        value={newVoterId}
                        onChange={(e) => setNewVoterId(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="new-voter-email">Email</Label>
                      <Input
                        id="new-voter-email"
                        type="email"
                        placeholder="your@email.com"
                        value={newVoterEmail}
                        onChange={(e) => setNewVoterEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="new-voter-password">New Password</Label>
                      <Input
                        id="new-voter-password"
                        type="password"
                        value={newVoterPassword}
                        onChange={(e) => setNewVoterPassword(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full"
                      onClick={handleRegister}
                    >
                      Create Account
                    </Button>
                    <Button
                      variant="link"
                      className="w-full"
                      onClick={() => setIsRegistering(false)}
                    >
                      Back to Login
                    </Button>
                  </CardContent>
                </>
              ) : (
                <>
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
                    <Button
                      variant="link"
                      className="mt-4 w-full"
                      onClick={() => setIsRegistering(true)}
                    >
                      Create a new account
                    </Button>
                  </CardContent>
                </>
              )}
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
