// This is a simple in-memory "database" to store users during development.
// In a real application, you would replace this with a proper database solution.

export type User = {
  voterId: string
  email: string
  password?: string
}

type Admin = {
  email: string
  password?: string
}

export type Candidate = {
  id: string
  name: string
  email: string
}

export type Election = {
  id: string
  name: string
  startTime: string
  endTime: string
  candidates: string[] // Array of candidate IDs
}

export type Vote = {
  voterId: string
  electionId: string
  candidateId: string
}

const initialVoters: User[] = [
  { voterId: 'voter', password: 'password', email: 'voter@example.com' },
]
const initialAdmins: Admin[] = [
  { email: 'admin@example.com', password: 'password' },
]

class InMemoryDatabase {
  private voters: User[]
  private admins: Admin[]
  private candidates: Candidate[]
  private elections: Election[]
  private votes: Vote[]

  constructor() {
    this.voters = [...initialVoters]
    this.admins = [...initialAdmins]
    this.candidates = []
    this.elections = []
    this.votes = []
  }

  // User Methods
  getVoters() {
    return [...this.voters]
  }

  addVoter(voter: User) {
    if (this.voters.some((v) => v.voterId === voter.voterId)) return
    this.voters.push(voter)
  }

  // Admin Methods
  getAdmins() {
    return [...this.admins]
  }

  addAdmin(admin: Admin) {
    if (this.admins.some((a) => a.email === admin.email)) return
    this.admins.push(admin)
  }

  // Candidate Methods
  getCandidates() {
    return [...this.candidates]
  }

  addCandidate(candidate: Candidate) {
    this.candidates.push(candidate)
  }

  // Election Methods
  getElections() {
    return [...this.elections]
  }

  addElection(election: Election) {
    this.elections.push(election)
  }

  // Vote Methods
  getVotes() {
    return [...this.votes]
  }

  addVote(vote: Vote) {
    // Prevent double voting
    if (this.hasVoterVoted(vote.voterId, vote.electionId)) {
      console.warn('This voter has already voted in this election.')
      return
    }
    this.votes.push(vote)
  }

  hasVoterVoted(voterId: string, electionId: string): boolean {
    return this.votes.some(
      (v) => v.voterId === voterId && v.electionId === electionId
    )
  }
}

// Create a single, shared instance of the database
export const db = new InMemoryDatabase()
