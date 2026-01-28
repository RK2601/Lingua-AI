import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy,
  Star,
  Target,
  BookOpen,
  Mic,
  PenTool,
  Headphones,
  Brain,
  Play,
  BarChart
} from "lucide-react";
import Header from "@/components/Header";
import { TestInterface } from "@/components/TestInterface";
import { useTestType } from "@/context/TestTypeContext";

const Test = () => {
  const [testStarted, setTestStarted] = useState(false);
  const [selectedSection, setSelectedSection] = useState("speaking");
  const [testResults, setTestResults] = useState<any>(null);
  const navigate = useNavigate();
  const { testType } = useTestType();

  const allTestSections = [
    {
      id: 'speaking',
      title: 'Speaking Test',
      description: 'Express yourself clearly and confidently',
      icon: Mic,
      duration: '15-20 minutes',
      questions: 8,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'writing',
      title: 'Writing Test',
      description: 'Demonstrate your written communication skills',
      icon: PenTool,
      duration: '53-60 minutes',
      questions: 2,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'reading',
      title: 'Reading Test',
      description: 'Show your reading comprehension abilities',
      icon: BookOpen,
      duration: '55-60 minutes',
      questions: 4,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'listening',
      title: 'Listening Test',
      description: 'Prove your listening comprehension skills',
      icon: Headphones,
      duration: '47-55 minutes',
      questions: 6,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const testSections = allTestSections.filter(section => {
    if (testType === 'general-ls') {
      return section.id === 'speaking' || section.id === 'listening';
    }
    return true;
  });

  const handleStartTest = (section?: string) => {
    if (section) {
      setSelectedSection(section);
    }
    setTestStarted(true);
  };

  const handleTestComplete = (results: any) => {
    setTestResults(results);
    setTestStarted(false);
    // In a real app, save results to database
    console.log("Test completed:", results);
    if (results?.resultId) {
      navigate(`/test/results/${results.resultId}`);
    }
  };

  if (testStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <TestInterface 
            initialSection={selectedSection}
            onTestComplete={handleTestComplete}
          />
        </main>
      </div>
    );
  }

  if (testResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <Header />
        <main className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
              <Trophy className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Test Completed!</h1>
            <p className="text-xl text-muted-foreground mb-6">
              Congratulations on completing your CELPIP practice test
            </p>
            <Badge className="bg-green-100 text-green-700 text-lg px-4 py-2">
              <Star className="w-5 h-5 mr-2" />
              Overall Score: Band {testResults.totalScore || '8.5'}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart className="w-5 h-5 mr-2" />
                  Performance Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Speaking</span>
                  <Badge>Band 8</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Writing</span>
                  <Badge>Band 9</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Reading</span>
                  <Badge>Band 8</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Listening</span>
                  <Badge>Band 9</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="w-5 h-5 mr-2" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Strengths:</strong> Excellent vocabulary usage and clear pronunciation
                  </p>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg">
                  <p className="text-sm text-orange-800">
                    <strong>Focus Areas:</strong> Work on complex sentence structures
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Next Steps:</strong> Practice advanced grammar patterns
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => setTestResults(null)}>
              <Play className="w-5 h-5 mr-2" />
              Take Another Test
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/dashboard')}>
              <Target className="w-5 h-5 mr-2" />
              View Progress
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/')}>
              Back to Home
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">CELPIP Practice Test</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Take a full-length practice test with AI-powered evaluation and instant feedback.
            Choose a specific section or take the complete test.
          </p>
        </div>

        <Tabs defaultValue="sections" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="sections">Practice by Section</TabsTrigger>
            <TabsTrigger value="full">Full Test</TabsTrigger>
          </TabsList>

          <TabsContent value="sections">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testSections.map((section) => (
                <Card key={section.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardHeader>
                    <div className={`bg-gradient-to-r ${section.color} rounded-lg p-3 w-fit mb-4`}>
                      <section.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="group-hover:text-blue-600 transition-colors">
                      {section.title}
                    </CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{section.duration}</span>
                      <span>{section.questions} questions</span>
                    </div>
                    <Button 
                      className="w-full" 
                      onClick={() => handleStartTest(section.id)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Start {section.title}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="full">
            <Card className="max-w-2xl mx-auto">
              <CardHeader className="text-center">
                <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-2xl">Complete CELPIP Test</CardTitle>
                <CardDescription className="text-lg">
                  Take the full test with all four sections for comprehensive evaluation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">3.5-4</div>
                    <div className="text-sm text-muted-foreground">Hours</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">20</div>
                    <div className="text-sm text-muted-foreground">Questions</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium">What you'll get:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-2" />
                      Comprehensive band score for each section
                    </li>
                    <li className="flex items-center">
                      <Brain className="w-4 h-4 text-purple-500 mr-2" />
                      Detailed AI feedback and improvement suggestions
                    </li>
                    <li className="flex items-center">
                      <Target className="w-4 h-4 text-blue-500 mr-2" />
                      Personalized study plan based on your performance
                    </li>
                    <li className="flex items-center">
                      <BarChart className="w-4 h-4 text-green-500 mr-2" />
                      Progress tracking and performance analytics
                    </li>
                  </ul>
                </div>

                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                  onClick={() => handleStartTest()}
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Full Test
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Tips */}
        <Card className="max-w-4xl mx-auto mt-12 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Brain className="w-5 h-5 mr-2 text-purple-600" />
              Test-Taking Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-medium text-purple-800">Before You Start:</h4>
                <ul className="text-sm space-y-1 text-purple-700">
                  <li>• Ensure you have a quiet environment</li>
                  <li>• Test your microphone and speakers</li>
                  <li>• Have a stable internet connection</li>
                  <li>• Allow browser microphone access</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-purple-800">During the Test:</h4>
                <ul className="text-sm space-y-1 text-purple-700">
                  <li>• Read instructions carefully</li>
                  <li>• Manage your time effectively</li>
                  <li>• Use the clue cards when needed</li>
                  <li>• Stay calm and focused</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Test;
