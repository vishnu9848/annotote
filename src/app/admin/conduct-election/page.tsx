import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function ConductElectionPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Conduct an Election</CardTitle>
        <CardDescription>
          Configure and start a new election.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is where the form to conduct an election will go.</p>
      </CardContent>
    </Card>
  )
}
