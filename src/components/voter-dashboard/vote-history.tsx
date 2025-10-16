import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDistanceToNow } from 'date-fns';

const voteHistory = [
  {
    id: 'vote-1',
    election: 'Q3 Project Funding Referendum',
    candidate: 'New Community Park',
    date: '2024-07-11T10:00:00Z',
    txHash: '0x123...abc',
  },
  {
    id: 'vote-2',
    election: 'Community Council Election 2024',
    candidate: 'Charlie Brown',
    date: '2024-08-02T18:30:00Z',
    txHash: '0x456...def',
  },
];

export function VoteHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Vote History</CardTitle>
        <CardDescription>A log of your recent votes.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Election</TableHead>
                <TableHead>Voted For</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {voteHistory.map((vote) => (
                <TableRow key={vote.id}>
                  <TableCell className="font-medium">{vote.election}</TableCell>
                  <TableCell>{vote.candidate}</TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(vote.date), {
                      addSuffix: true,
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
