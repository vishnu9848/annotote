// This is a simple in-memory "database" to store users during development.
// In a real application, you would replace this with a proper database solution.

type User = {
  voterId: string;
  email: string;
  password?: string;
};

type Admin = {
  email: string;
  password?: string;
};

export type Candidate = {
  id: string;
  name: string;
  email: string;
};

export type Election = {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  candidates: string[]; // Array of candidate IDs
};

const initialVoters: User[] = [
  { voterId: 'voter', password: 'password', email: 'voter@example.com' },
];
const initialAdmins: Admin[] = [{ email: 'admin@example.com', password: 'password' }];

class InMemoryDatabase {
  private voters: User[];
  private admins: Admin[];
  private candidates: Candidate[];
  private elections: Election[];

  constructor() {
    this.voters = [...initialVoters];
    this.admins = [...initialAdmins];
    this.candidates = [];
    this.elections = [];
  }

  // User Methods
  getVoters() {
    return [...this.voters];
  }

  addVoter(voter: User) {
    if (this.voters.some(v => v.voterId === voter.voterId)) return;
    this.voters.push(voter);
  }

  // Admin Methods
  getAdmins() {
    return [...this.admins];
  }

  addAdmin(admin: Admin) {
    if (this.admins.some(a => a.email === admin.email)) return;
    this.admins.push(admin);
  }

  // Candidate Methods
  getCandidates() {
    return [...this.candidates];
  }

  addCandidate(candidate: Candidate) {
    this.candidates.push(candidate);
  }

  // Election Methods
  getElections() {
    return [...this.elections];
  }

  addElection(election: Election) {
    this.elections.push(election);
  }
}

// Create a single, shared instance of the database
export const db = new InMemoryDatabase();
