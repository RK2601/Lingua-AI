
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp, 
  Target, 
  Calendar,
  Trophy,
  Brain,
  Star,
  Zap,
  BookOpen
} from "lucide-react";

type ProgressDashboardProps = {
  targetScore?: number;
  stats?: {
    bySection: {
      listening: { avgScore: number };
      reading: { avgScore: number };
      writing: { avgScore: number };
      speaking: { avgScore: number };
    };
    overall: { testsCompleted: number; studyHours: number; streak: number };
  };
};

const ProgressDashboard = ({ targetScore = 12, stats }: ProgressDashboardProps) => {
  const skillProgress = [
    {
      skill: "Speaking",
      current: stats?.bySection.speaking.avgScore ?? 0,
      target: targetScore,
    },
    {
      skill: "Writing",
      current: stats?.bySection.writing.avgScore ?? 0,
      target: targetScore,
    },
    {
      skill: "Reading",
      current: stats?.bySection.reading.avgScore ?? 0,
      target: targetScore,
    },
    {
      skill: "Listening",
      current: stats?.bySection.listening.avgScore ?? 0,
      target: targetScore,
    },
  ].map((item) => ({
    ...item,
    progress: item.target ? Math.min(100, Math.round((item.current / item.target) * 100)) : 0,
  }));

  const achievements = [
    { title: "First Speaking Session", icon: Trophy, earned: true },
    { title: "Writing Streak (7 days)", icon: Star, earned: true },
    { title: "Perfect Listening Score", icon: Target, earned: false },
    { title: "Vocabulary Master", icon: BookOpen, earned: false }
  ];

  const weeklyGoals = [
    {
      task: "Complete 3 speaking sessions",
      progress: Math.min(100, Math.round((stats?.overall.testsCompleted ?? 0) * 20)),
      completed: stats?.overall.testsCompleted ?? 0,
      total: 3,
    },
    {
      task: "Study 5 hours",
      progress: Math.min(100, Math.round(((stats?.overall.studyHours ?? 0) / 5) * 100)),
      completed: stats?.overall.studyHours ?? 0,
      total: 5,
    },
    {
      task: "Maintain streak",
      progress: Math.min(100, Math.round(((stats?.overall.streak ?? 0) / 7) * 100)),
      completed: stats?.overall.streak ?? 0,
      total: 7,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Your Learning Progress</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Track your CELPIP preparation journey with detailed analytics and personalized insights.
        </p>
      </div>

      {/* Overall Progress */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-0">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Overall Band Score</CardTitle>
              <CardDescription>Your current estimated CELPIP level</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-blue-600">7.2</div>
              <Badge className="bg-green-100 text-green-700 mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                +0.3 this week
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between text-sm mb-2">
            <span>Progress to Band 12</span>
            <span>60%</span>
          </div>
          <Progress value={60} className="h-3" />
        </CardContent>
      </Card>

      {/* Skills Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {skillProgress.map((skill, index) => (
          <Card key={index} className="text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{skill.skill}</CardTitle>
              <div className="text-2xl font-bold text-blue-600">
                {skill.current}
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={skill.progress} className="mb-2" />
              <div className="text-xs text-muted-foreground">
                Target: Band {skill.target}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Weekly Goals
            </CardTitle>
            <CardDescription>Your progress this week</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {weeklyGoals.map((goal, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{goal.task}</span>
                  <span className="text-muted-foreground">
                    {goal.completed}/{goal.total}
                  </span>
                </div>
                <Progress value={goal.progress} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Trophy className="w-5 h-5 mr-2" />
              Achievements
            </CardTitle>
            <CardDescription>Your learning milestones</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg mr-3 ${
                    achievement.earned 
                      ? 'bg-yellow-100 text-yellow-600' 
                      : 'bg-gray-200 text-gray-400'
                  }`}>
                    <achievement.icon className="w-4 h-4" />
                  </div>
                  <span className={`text-sm ${
                    achievement.earned ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {achievement.title}
                  </span>
                </div>
                {achievement.earned && (
                  <Badge className="bg-green-100 text-green-700 text-xs">
                    Earned
                  </Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-0">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="w-5 h-5 mr-2" />
            AI Insights & Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <Zap className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">Focus on Speaking Fluency</h4>
                  <p className="text-xs text-muted-foreground">
                    Your speaking responses show good vocabulary but could improve in fluency. 
                    Practice speaking for 2-3 minutes without pauses.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <div className="flex items-start">
                <div className="bg-green-100 p-2 rounded-lg mr-3">
                  <Target className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">Reading Comprehension Improvement</h4>
                  <p className="text-xs text-muted-foreground">
                    You're showing great progress! Focus on identifying key information 
                    in longer passages to boost your reading score.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
              <Brain className="w-4 h-4 mr-2" />
              Get Personalized Study Plan
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProgressDashboard;
