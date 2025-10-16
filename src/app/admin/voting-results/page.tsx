import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function VotingResultsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Voting Results</CardTitle>
        <CardDescription>
          View the results of ongoing and completed elections.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is where the voting results will be displayed.</p>
      </CardContent>
    </Card>
  )
}
