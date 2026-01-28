import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Play,
  CheckCircle,
  Clock,
  Users,
  Star,
  TrendingUp,
  Target,
  Award,
  ArrowRight
} from "lucide-react";
import Header from "@/components/Header";
import { getMockExams } from "@/lib/api";

const MockTests = () => {
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["mock-exams"],
    queryFn: getMockExams,
    staleTime: 1000 * 60 * 5,
  });

  const mockTests = useMemo(() => {
    const exams = data?.exams ?? [];
    return exams.map((exam) => ({
      id: exam.id,
      title: exam.title,
      status: "available",
      score: null as number | null,
      completedDate: null as string | null,
      difficulty: exam.difficulty ?? "Intermediate",
      duration: `${Math.round(exam.duration / 60)} hrs`,
      participants: 0,
      description:
        exam.description ??
        "Complete CELPIP practice test with all four sections: Listening, Reading, Writing, and Speaking",
    }));
  }, [data]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'in-progress': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'in-progress': return <Clock className="w-4 h-4" />;
      default: return <Play className="w-4 h-4" />;
    }
  };

  const handleStartTest = (testId: string) => {
    console.log(`Starting test ${testId}, navigating to /test/full-length/${testId}`);
    navigate(`/test/full-length/${testId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">CELPIP Full Length Mock Tests</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Complete <span className="text-blue-600 font-semibold">60 Full-Length Practice Tests</span> with AI Scoring for Every Section!
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span>Realistic CELPIP exam simulation</span>
            </div>
            <div className="flex items-center space-x-2 text-blue-600">
              <Star className="w-5 h-5" />
              <span>AI-powered scoring across all sections</span>
            </div>
            <div className="flex items-center space-x-2 text-purple-600">
              <TrendingUp className="w-5 h-5" />
              <span>In-depth performance feedback</span>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">
                {isLoading ? "..." : mockTests.length}
              </div>
              <div className="text-sm text-muted-foreground">Mock Tests</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">0</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">0</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">--</div>
              <div className="text-sm text-muted-foreground">Avg Score</div>
            </CardContent>
          </Card>
        </div>

        {/* Test Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {!isLoading && mockTests.length === 0 && (
            <Card className="col-span-full">
              <CardContent className="p-6 text-center text-muted-foreground">
                No mock exams are available yet.
              </CardContent>
            </Card>
          )}
          {mockTests.map((test) => (
            <Card key={test.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-lg">{test.title}</CardTitle>
                  <Badge className={getStatusColor(test.status)}>
                    {getStatusIcon(test.status)}
                    <span className="ml-1 capitalize">{test.status === 'in-progress' ? 'In Progress' : test.status}</span>
                  </Badge>
                </div>
                <CardDescription className="text-sm">{test.description}</CardDescription>
                {test.score && (
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{test.score}/12</div>
                    <div className="text-sm text-green-700">Your Score</div>
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {test.duration}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {test.participants}
                  </span>
                </div>
                
                {test.status === 'in-progress' && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>65%</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                )}

                {test.completedDate && (
                  <div className="text-sm text-muted-foreground">
                    Completed: {test.completedDate}
                  </div>
                )}

                <Button 
                  className="w-full" 
                  variant={test.status === 'completed' ? 'outline' : 'default'}
                  onClick={() => handleStartTest(test.id)}
                >
                  {test.status === 'completed' ? (
                    <>
                      <Award className="w-4 h-4 mr-2" />
                      View Results
                    </>
                  ) : test.status === 'in-progress' ? (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Continue
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Start
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <Card className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="p-8 text-center">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Ready for Your Next Challenge?</h3>
            <p className="text-muted-foreground mb-6">
              Take comprehensive mock tests and track your progress toward your CELPIP goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                onClick={() => {
                  if (mockTests[0]) {
                    handleStartTest(mockTests[0].id);
                  }
                }}
              >
                <Play className="w-5 h-5 mr-2" />
                Start Next Available Test
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/dashboard')}>
                <TrendingUp className="w-5 h-5 mr-2" />
                View Your Progress
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default MockTests;
