
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  Target, 
  Calendar,
  Trophy,
  Brain,
  Star,
  Zap,
  BookOpen,
  BarChart3,
  LineChart,
  PieChart,
  Activity
} from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  Pie,
  RadialBarChart,
  RadialBar,
  Area,
  AreaChart
} from "recharts";

type EnhancedProgressDashboardProps = {
  scoreHistory?: Array<{
    date: string;
    speaking: number | null;
    writing: number | null;
    reading: number | null;
    listening: number | null;
    overall: number | null;
  }>;
  stats?: {
    bySection: {
      listening: { avgScore: number };
      reading: { avgScore: number };
      writing: { avgScore: number };
      speaking: { avgScore: number };
    };
    overall: { avgScore: number; improvement: number };
  };
};

const EnhancedProgressDashboard = ({
  scoreHistory = [],
  stats,
}: EnhancedProgressDashboardProps) => {
  // Sample data for charts
  const progressData =
    scoreHistory.length > 0
      ? scoreHistory.map((point, index) => ({
          date: `Week ${index + 1}`,
          speaking: point.speaking ?? 0,
          writing: point.writing ?? 0,
          reading: point.reading ?? 0,
          listening: point.listening ?? 0,
          overall: point.overall ?? 0,
        }))
      : [
          { date: "Week 1", speaking: 6.5, writing: 7.0, reading: 6.0, listening: 6.5, overall: 6.5 },
          { date: "Week 2", speaking: 7.0, writing: 7.2, reading: 6.5, listening: 7.0, overall: 6.9 },
          { date: "Week 3", speaking: 7.2, writing: 7.5, reading: 7.0, listening: 7.2, overall: 7.2 },
          { date: "Week 4", speaking: 7.5, writing: 8.0, reading: 6.5, listening: 7.0, overall: 7.3 },
          { date: "Week 5", speaking: 7.8, writing: 8.2, reading: 7.2, listening: 7.5, overall: 7.7 },
          { date: "Week 6", speaking: 8.0, writing: 8.5, reading: 7.5, listening: 7.8, overall: 8.0 },
        ];

  const skillData = [
    { skill: "Speaking", current: stats?.bySection.speaking.avgScore ?? 0, target: 12, improvement: "+0.0" },
    { skill: "Writing", current: stats?.bySection.writing.avgScore ?? 0, target: 12, improvement: "+0.0" },
    { skill: "Reading", current: stats?.bySection.reading.avgScore ?? 0, target: 12, improvement: "+0.0" },
    { skill: "Listening", current: stats?.bySection.listening.avgScore ?? 0, target: 12, improvement: "+0.0" },
  ];

  const pieData = [
    { name: "Speaking", value: Math.round(stats?.bySection.speaking.avgScore ?? 0), color: "#3B82F6" },
    { name: "Writing", value: Math.round(stats?.bySection.writing.avgScore ?? 0), color: "#10B981" },
    { name: "Reading", value: Math.round(stats?.bySection.reading.avgScore ?? 0), color: "#F59E0B" },
    { name: "Listening", value: Math.round(stats?.bySection.listening.avgScore ?? 0), color: "#EF4444" },
  ];

  const chartConfig = {
    speaking: { label: "Speaking", color: "#3B82F6" },
    writing: { label: "Writing", color: "#10B981" },
    reading: { label: "Reading", color: "#F59E0B" },
    listening: { label: "Listening", color: "#EF4444" },
    overall: { label: "Overall", color: "#8B5CF6" }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Enhanced Progress Analytics</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Comprehensive insights into your CELPIP preparation with detailed charts and analytics.
        </p>
      </div>

      {/* Overall Progress Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-0">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Overall Band Score</CardTitle>
              <CardDescription>Your current estimated CELPIP level</CardDescription>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-blue-600">
                {(stats?.overall.avgScore ?? 0).toFixed(1)}
              </div>
              <Badge className="bg-green-100 text-green-700 mt-1">
                <TrendingUp className="w-3 h-3 mr-1" />
                {stats?.overall.improvement?.toFixed(1) ?? "0.0"} improvement
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between text-sm mb-2">
            <span>Progress to Band 12</span>
            <span>
              {Math.min(100, Math.round(((stats?.overall.avgScore ?? 0) / 12) * 100))}%
            </span>
          </div>
          <Progress
            value={Math.min(100, Math.round(((stats?.overall.avgScore ?? 0) / 12) * 100))}
            className="h-3"
          />
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress Over Time */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <LineChart className="w-5 h-5 mr-2" />
                  Progress Over Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <RechartsLineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[5, 12]} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="overall" stroke="#8B5CF6" strokeWidth={3} />
                    <Line type="monotone" dataKey="speaking" stroke="#3B82F6" strokeWidth={2} />
                    <Line type="monotone" dataKey="writing" stroke="#10B981" strokeWidth={2} />
                    <Line type="monotone" dataKey="reading" stroke="#F59E0B" strokeWidth={2} />
                    <Line type="monotone" dataKey="listening" stroke="#EF4444" strokeWidth={2} />
                  </RechartsLineChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Skills Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="w-5 h-5 mr-2" />
                  Study Time Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px]">
                  <RechartsPieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </RechartsPieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">24</div>
                <div className="text-sm text-muted-foreground">Tests Completed</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">42h</div>
                <div className="text-sm text-muted-foreground">Study Time</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">15</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">450</div>
                <div className="text-sm text-muted-foreground">Words Learned</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Trends</CardTitle>
              <CardDescription>Detailed analysis of your improvement patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[400px]">
                <AreaChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[5, 12]} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area type="monotone" dataKey="speaking" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} />
                  <Area type="monotone" dataKey="writing" stackId="2" stroke="#10B981" fill="#10B981" fillOpacity={0.1} />
                  <Area type="monotone" dataKey="reading" stackId="3" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.1} />
                  <Area type="monotone" dataKey="listening" stackId="4" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillData.map((skill, index) => (
              <Card key={index}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{skill.skill}</CardTitle>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-blue-600">
                      {skill.current}
                    </div>
                    <Badge className="bg-green-100 text-green-700">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {skill.improvement}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Progress value={(skill.current / skill.target) * 100} className="mb-2" />
                  <div className="text-xs text-muted-foreground">
                    Target: Band {skill.target}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="goals" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Goal Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { goal: 'Reach Band 12 in Speaking', progress: 67, target: 'Dec 2024' },
                  { goal: 'Complete 50 Practice Tests', progress: 48, target: 'Jan 2025' },
                  { goal: 'Master 1000 Vocabulary Words', progress: 45, target: 'Feb 2025' },
                  { goal: 'Achieve Overall Band 11', progress: 73, target: 'Mar 2025' }
                ].map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.goal}</span>
                      <span className="text-muted-foreground">Target: {item.target}</span>
                    </div>
                    <Progress value={item.progress} className="h-2" />
                    <div className="text-right text-sm text-muted-foreground">
                      {item.progress}% complete
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-0">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="w-5 h-5 mr-2" />
                AI-Powered Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="flex items-start">
                    <div className="bg-green-100 p-2 rounded-lg mr-3">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Strong Improvement Trend</h4>
                      <p className="text-xs text-muted-foreground">
                        Your overall score has improved by 1.5 bands in the last 6 weeks. 
                        This puts you on track to achieve Band 12 by March 2025.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-lg mr-3">
                      <Target className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Focus Area Recommendation</h4>
                      <p className="text-xs text-muted-foreground">
                        Reading shows the slowest improvement. Consider dedicating 30% more 
                        time to reading comprehension exercises.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="flex items-start">
                    <div className="bg-yellow-100 p-2 rounded-lg mr-3">
                      <Star className="w-4 h-4 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm mb-1">Optimal Study Pattern</h4>
                      <p className="text-xs text-muted-foreground">
                        Your performance peaks on Tuesdays and Thursdays. Consider scheduling 
                        challenging practice sessions on these days.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EnhancedProgressDashboard;
