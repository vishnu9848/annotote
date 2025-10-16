import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function VotePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Cast Your Vote</CardTitle>
        <CardDescription>
          Select a candidate and submit your vote.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is where the voting interface will go.</p>
      </CardContent>
    </Card>
  )
}
