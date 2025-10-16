import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function AdminDashboardPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, Admin!</CardTitle>
          <CardDescription>
            Select an option from the sidebar to get started.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            From here you can manage elections, view results, and configure
            candidate details.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
