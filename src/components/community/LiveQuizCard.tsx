
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, Users, Trophy } from "lucide-react";

interface LiveQuizProps {
  quiz: {
    id: number;
    title: string;
    description: string;
    participants: number;
    startTime: string;
    duration: string;
    prize: string;
    difficulty: string;
  };
}

const LiveQuizCard = ({ quiz }: LiveQuizProps) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{quiz.title}</CardTitle>
            <CardDescription>{quiz.description}</CardDescription>
          </div>
          <Badge className={getDifficultyColor(quiz.difficulty)}>
            {quiz.difficulty}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span>{quiz.startTime}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span>{quiz.participants} joined</span>
          </div>
        </div>

        <div className="text-sm text-muted-foreground">
          Duration: {quiz.duration}
        </div>

        <div className="p-3 bg-yellow-50 rounded-lg">
          <div className="flex items-center space-x-2 text-yellow-800">
            <Trophy className="w-4 h-4" />
            <span className="text-sm font-medium">{quiz.prize}</span>
          </div>
        </div>

        <Button className="w-full bg-gradient-to-r from-blue-500 to-green-500">
          <Play className="w-4 h-4 mr-2" />
          Join Quiz
        </Button>
      </CardContent>
    </Card>
  );
};

export default LiveQuizCard;
