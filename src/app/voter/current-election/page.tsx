import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function CurrentElectionPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Elections</CardTitle>
        <CardDescription>
          Here are the elections currently being conducted.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>This is where the list of current elections will be displayed.</p>
      </CardContent>
    </Card>
  )
}
