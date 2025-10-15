import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { getDashboardStats } from '@/lib/data'
import { Users, Archive, BarChartBig } from 'lucide-react'

export function StatsCards() {
  const stats = getDashboardStats()

  const statItems = [
    {
      title: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      icon: Users,
    },
    {
      title: 'Total Elections',
      value: stats.totalElections.toLocaleString(),
      icon: Archive,
    },
    {
      title: 'Total Votes Cast',
      value: stats.totalVotes.toLocaleString(),
      icon: BarChartBig,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {statItems.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            <item.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
            <p className="text-xs text-muted-foreground">
              Across all elections
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}