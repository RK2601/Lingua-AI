
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy,
  Star,
  CheckCircle,
  Target,
  TrendingUp,
  BookOpen,
  Lightbulb,
  ArrowRight,
  RotateCcw
} from "lucide-react";
import Header from "@/components/Header";

const TaskResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { section, taskId, response, score } = location.state || {};

  const resultData = {
    overallScore: score || 8,
    bandScore: score || 8,
    feedback: "Excellent and clear",
    description: "The response addresses all requirements with clear organization, varied vocabulary, and proper language use.",
    criteria: {
      coherence: Math.floor(Math.random() * 3) + 7,
      vocabulary: Math.floor(Math.random() * 3) + 8,
      readability: Math.floor(Math.random() * 3) + 9,
      fulfillment: Math.floor(Math.random() * 3) + 6
    },
    strengths: [
      "Clear organization and structure",
      "Appropriate use of formal language",
      "Good vocabulary range and accuracy",
      "Addresses all task requirements"
    ],
    improvements: [
      "Use more complex sentence structures",
      "Include more specific examples",
      "Enhance coherence between paragraphs"
    ],
    tips: [
      "Practice using transition words like 'furthermore', 'moreover', 'consequently'",
      "Develop ideas with specific examples and details",
      "Review grammar patterns for complex sentences"
    ]
  };

  const getScoreColor = (score: number) => {
    if (score >= 9) return "text-green-600";
    if (score >= 7) return "text-blue-600";
    if (score >= 5) return "text-orange-600";
    return "text-red-600";
  };

  const getScoreDescription = (score: number) => {
    if (score >= 9) return "Excellent";
    if (score >= 7) return "Good";
    if (score >= 5) return "Satisfactory";
    return "Needs Improvement";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4">CELPIP Score Result</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Receive feedback and estimated CELPIP scores for your {section} task, aligned with official evaluation criteria
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Score Card */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-lg border-0 bg-gradient-to-r from-blue-50 to-green-50">
              <CardHeader className="text-center pb-4">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 144 144">
                    <circle
                      cx="72"
                      cy="72"
                      r="60"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="72"
                      cy="72"
                      r="60"
                      stroke={resultData.overallScore >= 9 ? "#10b981" : resultData.overallScore >= 7 ? "#3b82f6" : "#f59e0b"}
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(resultData.overallScore / 12) * 377} 377`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className={`text-4xl font-bold ${getScoreColor(resultData.overallScore)}`}>
                        {resultData.overallScore}
                      </div>
                      <div className="text-sm text-muted-foreground">/12</div>
                    </div>
                  </div>
                </div>
                <CardTitle className="text-2xl">{resultData.feedback}</CardTitle>
                <CardDescription className="text-lg">
                  {resultData.description}
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Criteria Breakdown */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2 text-yellow-500" />
                  Score Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {Object.entries(resultData.criteria).map(([criterion, score]) => (
                    <div key={criterion} className="text-center">
                      <div className="relative w-20 h-20 mx-auto mb-3">
                        <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 80 80">
                          <circle
                            cx="40"
                            cy="40"
                            r="32"
                            stroke="#e5e7eb"
                            strokeWidth="8"
                            fill="none"
                          />
                          <circle
                            cx="40"
                            cy="40"
                            r="32"
                            stroke={score >= 9 ? "#10b981" : score >= 7 ? "#3b82f6" : score >= 5 ? "#f59e0b" : "#ef4444"}
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={`${(score / 12) * 201} 201`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className={`text-lg font-bold ${getScoreColor(score)}`}>
                            {score}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm font-medium capitalize mb-1">
                        {criterion}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        /12
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Detailed Feedback */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center text-green-700">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {resultData.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                        <span className="text-sm">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-orange-200">
                <CardHeader>
                  <CardTitle className="flex items-center text-orange-700">
                    <Target className="w-5 h-5 mr-2" />
                    Areas for Improvement
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {resultData.improvements.map((improvement, index) => (
                      <li key={index} className="flex items-start">
                        <Target className="w-4 h-4 text-orange-500 mr-2 mt-0.5" />
                        <span className="text-sm">{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* AI Tips */}
            <Card className="border-purple-200">
              <CardHeader>
                <CardTitle className="flex items-center text-purple-700">
                  <Lightbulb className="w-5 h-5 mr-2" />
                  AI-Powered Study Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {resultData.tips.map((tip, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
                      <Lightbulb className="w-4 h-4 text-purple-600 mt-0.5" />
                      <span className="text-sm text-purple-800">{tip}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" onClick={() => navigate('/practice')}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Try Another Task
                </Button>
                <Button variant="outline" className="w-full" onClick={() => navigate('/dashboard')}>
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Progress
                </Button>
                <Button variant="outline" className="w-full" onClick={() => navigate('/mock-tests')}>
                  <Trophy className="w-4 h-4 mr-2" />
                  Take Full Test
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Study Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="ghost" className="w-full justify-start" onClick={() => navigate('/tips-and-tricks')}>
                  <BookOpen className="w-4 h-4 mr-2" />
                  Study Articles
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </Button>
                <Button variant="ghost" className="w-full justify-start" onClick={() => navigate('/vocabulary-builder')}>
                  <Star className="w-4 h-4 mr-2" />
                  Vocabulary Builder
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </Button>
                <Button variant="ghost" className="w-full justify-start" onClick={() => navigate('/community')}>
                  <Target className="w-4 h-4 mr-2" />
                  Join Community
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-blue-50 to-green-50">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">
                  Band {resultData.bandScore}
                </div>
                <div className="text-sm text-muted-foreground mb-3">
                  Current Level: {getScoreDescription(resultData.bandScore)}
                </div>
                <div className="text-xs text-muted-foreground">
                  Target: Band 12 for Immigration
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskResults;
