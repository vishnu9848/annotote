import Link from 'next/link'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Election } from '@/lib/data'
import { ArrowRight, Calendar, Users } from 'lucide-react'
import { format } from 'date-fns'

interface ElectionCardProps {
  election: Election
}

export function ElectionCard({ election }: ElectionCardProps) {
  const totalVotes = election.candidates.reduce((sum, c) => sum + c.votes, 0)

  return (
    <Card className="flex flex-col transition-all hover:shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">{election.title}</CardTitle>
          <Badge
            variant={election.status === 'active' ? 'default' : 'secondary'}
            className={
              election.status === 'active'
                ? 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20'
                : ''
            }
          >
            {election.status === 'active' ? 'Active' : 'Closed'}
          </Badge>
        </div>
        <CardDescription>{election.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="mr-2 h-4 w-4" />
          <span>
            {format(new Date(election.startDate), 'MMM d')} -{' '}
            {format(new Date(election.endDate), 'MMM d, yyyy')}
          </span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
          <Users className="mr-2 h-4 w-4" />
          <span>{election.candidates.length} candidates</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/elections/${election.id}`}>
            {election.status === 'active' ? 'Go to Vote' : 'View Results'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
