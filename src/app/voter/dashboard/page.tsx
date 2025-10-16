import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function VoterDashboardPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, Voter!</CardTitle>
          <CardDescription>
            Select an option from the sidebar to get started.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            From here you can view current elections and cast your vote.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
