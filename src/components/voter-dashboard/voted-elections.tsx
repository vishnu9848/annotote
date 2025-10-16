'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getElections } from '@/lib/data';
import Link from 'next/link';
import { Button } from '../ui/button';

export function VotedElections() {
  const elections = getElections().filter((e) => e.status === 'closed');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Participated Elections</CardTitle>
        <CardDescription>
          Elections you have participated in.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {elections.map((election) => (
            <div
              key={election.id}
              className="flex items-center justify-between rounded-md border p-4"
            >
              <div>
                <Link
                  href={`/elections/${election.id}`}
                  className="font-semibold hover:underline"
                >
                  {election.title}
                </Link>
                <p className="text-sm text-muted-foreground">
                  Ended on {new Date(election.endDate).toLocaleDateString()}
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href={`/elections/${election.id}`}>View Results</Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
