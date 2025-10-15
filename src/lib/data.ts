export interface Candidate {
  id: string
  name: string
  votes: number
}

export interface Election {
  id: string
  title: string
  description: string
  status: 'active' | 'closed'
  candidates: Candidate[]
  startDate: string
  endDate: string
}

export interface DashboardStats {
  totalUsers: number
  totalElections: number
  totalVotes: number
}

export interface RevocationLog {
  id: string
  timestamp: string
  reason: string
  voterId: string
  electionId: string
}

const elections: Election[] = [
  {
    id: 'community-council-2024',
    title: 'Community Council Election 2024',
    description: 'Electing new members for the community council to serve for the next two years.',
    status: 'active',
    startDate: '2024-08-01T00:00:00Z',
    endDate: '2024-08-15T23:59:59Z',
    candidates: [
      { id: 'cc-alice', name: 'Alice Johnson', votes: 120 },
      { id: 'cc-bob', name: 'Bob Williams', votes: 98 },
      { id: 'cc-charlie', name: 'Charlie Brown', votes: 152 },
    ],
  },
  {
    id: 'student-gov-fall-2024',
    title: 'Student Government Fall 2024',
    description: 'Annual election for key positions in the university student government.',
    status: 'active',
    startDate: '2024-09-01T00:00:00Z',
    endDate: '2024-09-07T23:59:59Z',
    candidates: [
      { id: 'sg-diana', name: 'Diana Prince', votes: 450 },
      { id: 'sg-bruce', name: 'Bruce Wayne', votes: 421 },
      { id: 'sg-clark', name: 'Clark Kent', votes: 399 },
    ],
  },
  {
    id: 'project-funding-q3',
    title: 'Q3 Project Funding Referendum',
    description: 'Vote on which community project proposal receives funding for the third quarter.',
    status: 'closed',
    startDate: '2024-07-10T00:00:00Z',
    endDate: '2024-07-12T23:59:59Z',
    candidates: [
      { id: 'pf-park', name: 'New Community Park', votes: 890 },
      { id: 'pf-library', name: 'Library Renovation', votes: 765 },
    ],
  },
]

const dashboardStats: DashboardStats = {
  totalUsers: 5820,
  totalElections: 12,
  totalVotes: 42198,
}

const revocationLogs: RevocationLog[] = [
  {
    id: 'log-001',
    timestamp: '2024-07-11T14:35:12Z',
    reason: 'Suspicious voting pattern detected from multiple IPs.',
    voterId: 'voter-anon-******f4e3',
    electionId: 'project-funding-q3',
  },
  {
    id: 'log-002',
    timestamp: '2024-07-11T10:02:45Z',
    reason: 'Voter self-reported an error and requested a revote.',
    voterId: 'voter-anon-******a1b2',
    electionId: 'project-funding-q3',
  },
  {
    id: 'log-003',
    timestamp: '2024-05-20T09:15:00Z',
    reason: 'Formal audit required disclosure for legal compliance.',
    voterId: 'voter-anon-******c9d8',
    electionId: 'archive-school-board-2023',
  },
]

export const getElections = (): Election[] => elections
export const getElectionById = (id: string): Election | undefined =>
  elections.find((e) => e.id === id)
export const getDashboardStats = (): DashboardStats => dashboardStats
export const getRevocationLogs = (): RevocationLog[] => revocationLogs
