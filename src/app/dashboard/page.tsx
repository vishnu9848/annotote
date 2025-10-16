import { StatsCards } from '@/components/dashboard/stats-cards'
import { ElectionsChart } from '@/components/dashboard/elections-chart'
import { RevocationLogs } from '@/components/dashboard/revocation-logs'

export default function DashboardPage() {
  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Live overview of users, elections, and system activity.
        </p>
      </div>

      <div className="space-y-8">
        <StatsCards />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ElectionsChart />
          </div>
          <div className="lg:col-span-1">
            <RevocationLogs />
          </div>
        </div>
      </div>
    </div>
  )
}
