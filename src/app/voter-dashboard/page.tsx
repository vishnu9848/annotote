import { VotedElections } from '@/components/voter-dashboard/voted-elections';
import { VoteHistory } from '@/components/voter-dashboard/vote-history';
import { UserProfile } from '@/components/voter-dashboard/user-profile';

export default function VoterDashboardPage() {
  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Voter Dashboard
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          View your voting history and manage your profile.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <VotedElections />
          <VoteHistory />
        </div>
        <div className="lg:col-span-1">
          <UserProfile />
        </div>
      </div>
    </div>
  );
}
