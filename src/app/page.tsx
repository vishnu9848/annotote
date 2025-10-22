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
import { useToast } from '@/hooks/use-toast'
import { ShieldCheck } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

// In-memory user stores - initial data
const initialVoters = [
  { voterId: 'voter', password: 'password', email: 'voter@example.com' },
]
const initialAdmins = [{ email: 'admin@example.com', password: 'password' }]

export default function LoginPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState('voter')

  const [voters, setVoters] = useState(initialVoters)
  const [admins, setAdmins] = useState(initialAdmins)

  // Login States
  const [voterId, setVoterId] = useState('')
  const [voterPassword, setVoterPassword] = useState('')
  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')

  // Voter Registration States
  const [isRegisteringVoter, setIsRegisteringVoter] = useState(false)
  const [newVoterId, setNewVoterId] = useState('')
  const [newVoterEmail, setNewVoterEmail] = useState('')
  const [newVoterPassword, setNewVoterPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Admin Registration States
  const [isRegisteringAdmin, setIsRegisteringAdmin] = useState(false)
  const [newAdminEmail, setNewAdminEmail] = useState('')
  const [newAdminPassword, setNewAdminPassword] = useState('')
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('')

  const handleVoterLogin = () => {
    if (!voterId || !voterPassword) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Please enter your Voter ID and Password.',
      })
      return
    }

    const voter = voters.find((v) => v.voterId === voterId)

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
    if (!adminEmail || !adminPassword) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Please enter your Email and Password.',
      })
      return
    }
    const admin = admins.find((a) => a.email === adminEmail)

    if (admin && admin.password === adminPassword) {
      router.push('/admin/dashboard')
    } else {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Invalid email or password.',
      })
    }
  }

  const handleVoterRegister = () => {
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

    if (voters.find((v) => v.voterId === newVoterId)) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'This Voter ID is already taken.',
      })
      return
    }

    // Add new user to our in-memory list
    const newVoter = {
      voterId: newVoterId,
      password: newVoterPassword,
      email: newVoterEmail,
    }
    setVoters([...voters, newVoter])

    toast({
      title: 'Registration Successful',
      description: 'You can now log in with your new credentials.',
    })
    setIsRegisteringVoter(false)
    // Clear registration form
    setNewVoterId('')
    setNewVoterEmail('')
    setNewVoterPassword('')
    setConfirmPassword('')
  }

  const handleAdminRegister = () => {
    if (!newAdminEmail || !newAdminPassword || !confirmAdminPassword) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'Please fill out all fields.',
      })
      return
    }
    if (newAdminPassword !== confirmAdminPassword) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'Passwords do not match.',
      })
      return
    }

    if (admins.find((a) => a.email === newAdminEmail)) {
      toast({
        variant: 'destructive',
        title: 'Registration Failed',
        description: 'This email is already registered.',
      })
      return
    }

    // Add new admin to our in-memory list
    const newAdmin = { email: newAdminEmail, password: newAdminPassword }
    setAdmins([...admins, newAdmin])

    toast({
      title: 'Admin Registration Successful',
      description: 'You can now log in with your new admin credentials.',
    })
    setIsRegisteringAdmin(false)
    // Clear registration form
    setNewAdminEmail('')
    setNewAdminPassword('')
    setConfirmAdminPassword('')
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
        <Tabs
          defaultValue="voter"
          className="w-full"
          value={activeTab}
          onValueChange={setActiveTab}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="voter">Voter</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>
          <TabsContent value="voter">
            <Card>
              {isRegisteringVoter ? (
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
                      onClick={handleVoterRegister}
                    >
                      Create Account
                    </Button>
                    <Button
                      variant="link"
                      className="w-full"
                      onClick={() => setIsRegisteringVoter(false)}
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
                      onClick={() => setIsRegisteringVoter(true)}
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
              {isRegisteringAdmin ? (
                <>
                  <CardHeader>
                    <CardTitle>Create Admin Account</CardTitle>
                    <CardDescription>
                      Enter your details to create a new admin account.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="new-admin-email">Email</Label>
                      <Input
                        id="new-admin-email"
                        type="email"
                        placeholder="admin@example.com"
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="new-admin-password">New Password</Label>
                      <Input
                        id="new-admin-password"
                        type="password"
                        value={newAdminPassword}
                        onChange={(e) => setNewAdminPassword(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirm-admin-password">
                        Confirm Password
                      </Label>
                      <Input
                        id="confirm-admin-password"
                        type="password"
                        value={confirmAdminPassword}
                        onChange={(e) =>
                          setConfirmAdminPassword(e.target.value)
                        }
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full"
                      onClick={handleAdminRegister}
                    >
                      Create Account
                    </Button>
                    <Button
                      variant="link"
                      className="w-full"
                      onClick={() => setIsRegisteringAdmin(false)}
                    >
                      Back to Login
                    </Button>
                  </CardContent>
                </>
              ) : (
                <>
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
                    <Button
                      variant="link"
                      className="mt-4 w-full"
                      onClick={() => setIsRegisteringAdmin(true)}
                    >
                      Create a new account
                    </Button>
                  </CardContent>
                </>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
