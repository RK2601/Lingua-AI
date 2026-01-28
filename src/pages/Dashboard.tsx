import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3, 
  Calendar, 
  Target, 
  Trophy, 
  Pin,
  BookOpen,
  Users,
  MessageSquare
} from "lucide-react";
import Header from "@/components/Header";
import ProgressDashboard from "@/components/ProgressDashboard";
import EnhancedProgressDashboard from "@/components/EnhancedProgressDashboard";
import PinnedItems from "@/components/PinnedItems";
import StudyPlanDisplay from "@/components/StudyPlanDisplay";
import { StudyPlanGenerator } from "@/services/studyPlanGenerator";
import { getMe, getTestHistory, getUserProgress, getUserStats } from "@/lib/api";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [historyType, setHistoryType] = useState("all");
  const [historySearch, setHistorySearch] = useState("");
  const navigate = useNavigate();
  const { data: statsData } = useQuery({
    queryKey: ["user-stats"],
    queryFn: getUserStats,
    staleTime: 1000 * 60 * 2,
  });
  const { data: progressData } = useQuery({
    queryKey: ["user-progress"],
    queryFn: getUserProgress,
    staleTime: 1000 * 60 * 2,
  });
  const { data: userData } = useQuery({
    queryKey: ["user-me"],
    queryFn: getMe,
    staleTime: 1000 * 60 * 5,
  });
  const { data: historyData } = useQuery({
    queryKey: ["test-history"],
    queryFn: getTestHistory,
    staleTime: 1000 * 60 * 2,
  });

  const studyPlan = useMemo(() => {
    const savedGoal = (() => {
      try {
        return JSON.parse(localStorage.getItem("studyGoal") ?? "null");
      } catch {
        return null;
      }
    })();

    const profile = userData?.profile;
    const testDate =
      profile?.testDate ?? new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString();
    const targetBand = profile?.targetScore ?? 12;
    const currentLevel = profile?.currentLevel ?? "intermediate";
    const dailyHours =
      savedGoal?.dailyHours ??
      (profile?.studyHoursPerWeek ? profile.studyHoursPerWeek / 7 : 3);

    const goalData = {
      primaryGoal:
        savedGoal?.primaryGoal ?? "Achieve Band 12 in all sections for Canadian immigration",
      targetBand,
      currentLevel,
      testDate,
      dailyHours,
      weakAreas:
        savedGoal?.weakAreas ?? [
          "Reading Comprehension",
          "Speaking Fluency",
          "Writing Structure",
          "Listening for Details",
        ],
    };

    return StudyPlanGenerator.generateStudyPlan(goalData, userData?.id ?? "me");
  }, [userData]);

  const filteredHistory = useMemo(() => {
    const results = historyData?.results ?? [];
    return results.filter((result) => {
      if (historyType !== "all" && result.testType !== historyType) return false;
      if (!historySearch.trim()) return true;
      const query = historySearch.toLowerCase();
      return (
        result.testType.toLowerCase().includes(query) ||
        format(new Date(result.completedAt), "PP p").toLowerCase().includes(query)
      );
    });
  }, [historyData, historySearch, historyType]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Your Learning Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            Track your progress, review your performance, and stay motivated on your CELPIP journey.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="progress" className="flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              Progress
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              History
            </TabsTrigger>
            <TabsTrigger value="study-plan" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Study Plan
            </TabsTrigger>
            <TabsTrigger value="pinned" className="flex items-center gap-2">
              <Pin className="w-4 h-4" />
              Pinned
            </TabsTrigger>
            <TabsTrigger value="community" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Community
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Quick Stats */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Current Band Score</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {(statsData?.overall.avgScore ?? 0).toFixed(1)}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {statsData?.overall.improvement?.toFixed(1) ?? "0.0"} from last week
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Tests Completed</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {statsData?.overall.testsCompleted ?? 0}
                  </div>
                  <p className="text-xs text-muted-foreground">Updated from recent tests</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Study Streak</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {statsData?.overall.streak ?? 0} days
                  </div>
                  <p className="text-xs text-muted-foreground">Keep it up!</p>
                </CardContent>
              </Card>
            </div>

            <ProgressDashboard
              targetScore={statsData?.bySection ? 12 : 12}
              stats={
                statsData
                  ? {
                      bySection: statsData.bySection,
                      overall: statsData.overall,
                    }
                  : undefined
              }
            />

            <Card>
              <CardHeader>
                <CardTitle>Recent Test Attempts</CardTitle>
                <CardDescription>Your most recent completed tests</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {(historyData?.results ?? []).length === 0 && (
                  <div className="text-sm text-muted-foreground">
                    No completed tests yet.
                  </div>
                )}
                {(historyData?.results ?? []).map((result) => (
                  <div
                    key={result.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div>
                      <div className="font-medium capitalize">
                        {result.testType.replace("_", " ")}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {format(new Date(result.completedAt), "PP p")}
                      </div>
                    </div>
                    <div className="text-sm font-semibold">
                      {result.overallScore ?? 0}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="mt-6">
            <EnhancedProgressDashboard
              scoreHistory={progressData?.scoreHistory ?? []}
              stats={
                statsData
                  ? {
                      bySection: statsData.bySection,
                      overall: statsData.overall,
                    }
                  : undefined
              }
            />
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Test History</CardTitle>
                <CardDescription>Review all completed attempts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                  <Input
                    placeholder="Search by type or date..."
                    value={historySearch}
                    onChange={(e) => setHistorySearch(e.target.value)}
                  />
                  <Select value={historyType} onValueChange={setHistoryType}>
                    <SelectTrigger className="md:w-56">
                      <SelectValue placeholder="Filter by type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="mock_exam">Mock Exam</SelectItem>
                      <SelectItem value="practice">Practice</SelectItem>
                      <SelectItem value="component">Component</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {filteredHistory.length === 0 && (
                  <div className="text-sm text-muted-foreground">
                    No matching test results found.
                  </div>
                )}

                {filteredHistory.map((result) => (
                  <div
                    key={result.id}
                    className="flex flex-col gap-3 rounded-lg border p-4 md:flex-row md:items-center md:justify-between"
                  >
                    <div>
                      <div className="font-medium capitalize">
                        {result.testType.replace("_", " ")}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {format(new Date(result.completedAt), "PP p")}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-sm font-semibold">
                        {result.overallScore ?? 0}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/test/results/${result.id}`)}
                      >
                        View Analysis
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="study-plan" className="mt-6">
            <StudyPlanDisplay studyPlan={studyPlan} currentWeek={2} />
          </TabsContent>

          <TabsContent value="pinned" className="mt-6">
            <PinnedItems />
          </TabsContent>

          <TabsContent value="community" className="mt-6">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Community Activity
                  </CardTitle>
                  <CardDescription>Stay connected with fellow CELPIP learners</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">12</div>
                      <div className="text-sm text-muted-foreground">Posts This Week</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">3</div>
                      <div className="text-sm text-muted-foreground">Study Groups</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">45</div>
                      <div className="text-sm text-muted-foreground">Helpful Votes</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">8</div>
                      <div className="text-sm text-muted-foreground">Quiz Participations</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Recent Activity</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <MessageSquare className="w-4 h-4 text-blue-500" />
                        <div className="flex-1">
                          <div className="font-medium text-sm">You posted in "Speaking Tips"</div>
                          <div className="text-xs text-muted-foreground">2 hours ago</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                        <div className="flex-1">
                          <div className="font-medium text-sm">Completed "Vocabulary Challenge"</div>
                          <div className="text-xs text-muted-foreground">1 day ago</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <Users className="w-4 h-4 text-green-500" />
                        <div className="flex-1">
                          <div className="font-medium text-sm">Joined "Writing Workshop" group</div>
                          <div className="text-xs text-muted-foreground">3 days ago</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <Button className="w-full" asChild>
                      <a href="/community">Visit Community</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;
