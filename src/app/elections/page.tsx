import { ElectionCard } from '@/components/voting/election-card'
import { getElections } from '@/lib/data'
import { FileText } from 'lucide-react'

export default function ElectionsPage() {
  const elections = getElections()

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Active Elections
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Cast your vote securely and anonymously. Your voice matters.
        </p>
      </div>

      {elections.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {elections.map((election) => (
            <ElectionCard key={election.id} election={election} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
          <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">
            No Elections Found
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            There are currently no active elections. Please check back later.
          </p>
        </div>
      )}
    </div>
  )
}
