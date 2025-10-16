import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '../ui/button';

export function UserProfile() {
  return (
    <Card>
      <CardHeader className="items-center text-center">
        <Avatar className="h-24 w-24 mb-4">
          <AvatarImage src="https://picsum.photos/seed/voter/200" data-ai-hint="profile picture" />
          <AvatarFallback>V</AvatarFallback>
        </Avatar>
        <CardTitle>Voter-Anon-42</CardTitle>
        <CardDescription>Verified Voter</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <Badge>Verified</Badge>
        <p className="text-xs text-muted-foreground mt-4">
          Your identity is anonymized to protect your privacy.
        </p>
        <Button variant="outline" className="mt-6 w-full">Manage Profile</Button>
      </CardContent>
    </Card>
  );
}
