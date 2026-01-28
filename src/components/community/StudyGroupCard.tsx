
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Lock, Calendar, Crown } from "lucide-react";

interface StudyGroupProps {
  group: {
    id: number;
    name: string;
    description: string;
    members: number;
    isPrivate: boolean;
    admin: string;
    tags: string[];
    nextSession: string;
  };
}

const StudyGroupCard = ({ group }: StudyGroupProps) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              {group.name}
              {group.isPrivate && <Lock className="w-4 h-4 text-muted-foreground" />}
            </CardTitle>
            <CardDescription>{group.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{group.members} members</span>
          </div>
          <div className="flex items-center space-x-1 text-muted-foreground">
            <Crown className="w-4 h-4" />
            <span>{group.admin}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {group.tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>Next session: {group.nextSession}</span>
        </div>

        <Button className="w-full" variant={group.isPrivate ? "outline" : "default"}>
          {group.isPrivate ? "Request to Join" : "Join Group"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default StudyGroupCard;
