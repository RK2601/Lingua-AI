
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  MessageSquare, 
  PenTool, 
  Headphones, 
  Brain, 
  Trophy, 
  Target,
  Zap,
  Star,
  Play,
  User
} from "lucide-react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import PracticeModules from "@/components/PracticeModules";
import ProgressDashboard from "@/components/ProgressDashboard";
import { useTestType } from "@/context/TestTypeContext";
import TestTypeSelector from "@/components/TestTypeSelector";


const Index = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { testType } = useTestType();

  if (!testType) {
    return <TestTypeSelector />;
  }

  const isGeneralLS = testType === 'general-ls';

  const practiceCards = [
    {
      to: "/speaking-coach",
      color: "from-blue-500 to-blue-600",
      icon: Headphones,
      title: "AI Speaking Coach",
      description: "Practice speaking with real-time AI feedback",
      test: ['general', 'general-ls']
    },
    {
      to: "/practice",
      color: "from-orange-500 to-orange-600",
      icon: PenTool,
      title: "Smart Writing Evaluator",
      description: "Get instant feedback on your writing",
      test: ['general']
    },
    {
      to: "/practice",
      color: "from-green-500 to-green-600",
      icon: Headphones,
      title: "Adaptive Listening",
      description: "Interactive listening practice with AI",
      test: ['general', 'general-ls']
    },
    {
      to: "/practice",
      color: "from-purple-500 to-purple-600",
      icon: BookOpen,
      title: "Reading Analyzer",
      description: "Comprehensive reading comprehension",
      test: ['general']
    }
  ];

  const availablePracticeCards = practiceCards.filter(card => card.test.includes(testType));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <HeroSection />
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-12">
          <TabsList className="grid grid-cols-4 w-full max-w-2xl mx-auto mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="practice">Practice</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="ai-coach">AI Coach</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <FeaturesGrid />
          </TabsContent>

          <TabsContent value="practice">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {availablePracticeCards.map((card, index) => (
                <Link to={card.to} key={index}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                    <CardHeader className="flex-grow">
                      <div className={`bg-gradient-to-r ${card.color} rounded-lg p-3 w-fit`}>
                        <card.icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle>{card.title}</CardTitle>
                      <CardDescription>{card.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">Try Now</Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            { !isGeneralLS && <PracticeModules /> }
          </TabsContent>

          <TabsContent value="progress">
            <ProgressDashboard />
          </TabsContent>

          <TabsContent value="ai-coach">
            <div className="text-center py-12">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Brain className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">AI-Powered Personal Tutor</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Get personalized feedback, adaptive learning paths, and real-time coaching 
                from our advanced AI mentor system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600" asChild>
                  <Link to="/speaking-coach">
                    <Zap className="w-5 h-5 mr-2" />
                    Start AI Coaching Session
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/login">
                    <User className="w-5 h-5 mr-2" />
                    Sign Up Now
                  </Link>
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Call to Action Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your CELPIP Journey?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of learners achieving Band 12 with AI-powered preparation</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/login">
                  <User className="w-5 h-5 mr-2" />
                  Create Free Account
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600" asChild>
                <Link to="/mock-tests">
                  <Play className="w-5 h-5 mr-2" />
                  Try Mock Test
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
