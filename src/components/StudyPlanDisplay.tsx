
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  Clock, 
  Target, 
  BookOpen, 
  Trophy,
  CheckCircle,
  AlertCircle,
  Play,
  Star
} from "lucide-react";
import { StudyPlan, WeeklyPlan } from "@/services/studyPlanGenerator";

interface StudyPlanDisplayProps {
  studyPlan: StudyPlan;
  currentWeek?: number;
  onStartTask?: (taskId: string) => void;
}

const StudyPlanDisplay = ({ studyPlan, currentWeek = 1, onStartTask }: StudyPlanDisplayProps) => {
  const totalDays = Math.ceil((new Date(studyPlan.goalData.testDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  const progressPercentage = (currentWeek / studyPlan.totalWeeks) * 100;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSkillIcon = (skill: string) => {
    switch (skill) {
      case 'speaking': return '🗣️';
      case 'writing': return '✍️';
      case 'reading': return '📖';
      case 'listening': return '👂';
      default: return '📚';
    }
  };

  return (
    <div className="space-y-6">
      {/* Plan Overview */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="w-6 h-6 mr-2" />
            Your Personalized Study Plan
          </CardTitle>
          <CardDescription>
            Customized for your Band {studyPlan.goalData.targetBand} goal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{totalDays}</div>
              <div className="text-sm text-muted-foreground">Days to Test</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{studyPlan.totalWeeks}</div>
              <div className="text-sm text-muted-foreground">Study Weeks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{studyPlan.goalData.dailyHours}h</div>
              <div className="text-sm text-muted-foreground">Daily Hours</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{studyPlan.milestones.length}</div>
              <div className="text-sm text-muted-foreground">Milestones</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>Week {currentWeek} of {studyPlan.totalWeeks}</span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="outline">Primary Goal: {studyPlan.goalData.primaryGoal.slice(0, 50)}...</Badge>
            <Badge variant="outline">Current Level: {studyPlan.goalData.currentLevel}</Badge>
            <Badge className="bg-gradient-to-r from-blue-500 to-green-500 text-white">
              Target: Band {studyPlan.goalData.targetBand}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="current-week" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="current-week">Current Week</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="full-plan">Full Plan</TabsTrigger>
          <TabsTrigger value="focus-areas">Focus Areas</TabsTrigger>
        </TabsList>

        <TabsContent value="current-week">
          <CurrentWeekView 
            weekPlan={studyPlan.weeklyPlans[currentWeek - 1]} 
            onStartTask={onStartTask}
            getPriorityColor={getPriorityColor}
            getSkillIcon={getSkillIcon}
          />
        </TabsContent>

        <TabsContent value="milestones">
          <MilestonesView milestones={studyPlan.milestones} currentWeek={currentWeek} />
        </TabsContent>

        <TabsContent value="full-plan">
          <FullPlanView 
            weeklyPlans={studyPlan.weeklyPlans} 
            currentWeek={currentWeek}
            getSkillIcon={getSkillIcon}
          />
        </TabsContent>

        <TabsContent value="focus-areas">
          <FocusAreasView weakAreas={studyPlan.goalData.weakAreas} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

const CurrentWeekView = ({ weekPlan, onStartTask, getPriorityColor, getSkillIcon }: any) => {
  if (!weekPlan) return <div>No data for current week</div>;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Week {weekPlan.week} - {weekPlan.focus}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-lg font-semibold text-blue-600">{weekPlan.practiceTests}</div>
              <div className="text-sm text-muted-foreground">Practice Tests</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-lg font-semibold text-green-600">{weekPlan.mockTests}</div>
              <div className="text-sm text-muted-foreground">Mock Tests</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-lg font-semibold text-purple-600">{weekPlan.vocabularyGoal}</div>
              <div className="text-sm text-muted-foreground">New Words</div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium">Daily Tasks</h4>
            {weekPlan.tasks.map((task: any) => (
              <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{getSkillIcon(task.skill)}</span>
                  <div>
                    <div className="font-medium">{task.title}</div>
                    <div className="text-sm text-muted-foreground">{task.description}</div>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {task.estimatedTime}min
                      </span>
                    </div>
                  </div>
                </div>
                <Button 
                  size="sm" 
                  onClick={() => onStartTask?.(task.id)}
                  className="bg-gradient-to-r from-blue-500 to-green-500"
                >
                  <Play className="w-4 h-4 mr-1" />
                  Start
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const MilestonesView = ({ milestones, currentWeek }: any) => (
  <div className="space-y-4">
    {milestones.map((milestone: any, index: number) => (
      <Card key={index} className={milestone.week <= currentWeek ? 'border-green-200 bg-green-50' : ''}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {milestone.week <= currentWeek ? (
                <CheckCircle className="w-6 h-6 text-green-600" />
              ) : (
                <Trophy className="w-6 h-6 text-gray-400" />
              )}
              <div>
                <div className="font-medium">{milestone.title}</div>
                <div className="text-sm text-muted-foreground">{milestone.description}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Week {milestone.week}</div>
              <Badge variant={milestone.week <= currentWeek ? 'default' : 'outline'}>
                Band {milestone.targetScore}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
);

const FullPlanView = ({ weeklyPlans, currentWeek, getSkillIcon }: any) => (
  <div className="space-y-4">
    {weeklyPlans.map((week: WeeklyPlan, index: number) => (
      <Card key={index} className={week.week === currentWeek ? 'border-blue-200 bg-blue-50' : ''}>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Week {week.week} - {week.focus}</CardTitle>
            {week.week === currentWeek && <Badge>Current</Badge>}
            {week.week < currentWeek && <CheckCircle className="w-5 h-5 text-green-600" />}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>Tests: {week.practiceTests + week.mockTests}</div>
            <div>Tasks: {week.tasks.length}</div>
            <div>Vocabulary: {week.vocabularyGoal} words</div>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
);

const FocusAreasView = ({ weakAreas }: any) => (
  <div className="space-y-4">
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <AlertCircle className="w-5 h-5 mr-2" />
          Your Focus Areas
        </CardTitle>
        <CardDescription>Areas identified for improvement</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {weakAreas.map((area: string, index: number) => (
            <div key={index} className="p-3 border rounded-lg">
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-2 text-yellow-500" />
                <span className="font-medium">{area}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
);

export default StudyPlanDisplay;
