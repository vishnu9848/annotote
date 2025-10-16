import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function CandidateDetailsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Enter Candidate Details</CardTitle>
        <CardDescription>
          Add and manage candidates for the elections.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is where the form to enter candidate details will go.</p>
      </CardContent>
    </Card>
  )
}
