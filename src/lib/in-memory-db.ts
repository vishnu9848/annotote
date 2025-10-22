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

const initialVoters: User[] = [
  { voterId: 'voter', password: 'password', email: 'voter@example.com' },
];
const initialAdmins: Admin[] = [{ email: 'admin@example.com', password: 'password' }];

class InMemoryDatabase {
  private voters: User[];
  private admins: Admin[];

  constructor() {
    this.voters = [...initialVoters];
    this.admins = [...initialAdmins];
  }

  getVoters() {
    return this.voters;
  }

  addVoter(voter: User) {
    this.voters.push(voter);
  }

  getAdmins() {
    return this.admins;
  }

  addAdmin(admin: Admin) {
    this.admins.push(admin);
  }
}

// Create a single, shared instance of the database
export const db = new InMemoryDatabase();
