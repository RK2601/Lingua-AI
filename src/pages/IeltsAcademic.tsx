
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  MessageSquare, 
  PenTool, 
  Headphones, 
  Brain, 
  Target,
  Zap,
  Play,
  User,
  GraduationCap
} from "lucide-react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import ProgressDashboard from "@/components/ProgressDashboard";

const IeltsAcademic = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const practiceCards = [
    {
      to: "/speaking-coach",
      color: "from-red-500 to-red-600",
      icon: MessageSquare,
      title: "IELTS Speaking Coach",
      description: "Practice IELTS speaking test with AI feedback"
    },
    {
      to: "/practice",
      color: "from-orange-500 to-orange-600",
      icon: PenTool,
      title: "Academic Writing Tasks",
      description: "Task 1 (Graphs/Charts) & Task 2 (Essays)"
    },
    {
      to: "/practice",
      color: "from-pink-500 to-pink-600",
      icon: Headphones,
      title: "Academic Listening",
      description: "4-section listening test with academic content"
    },
    {
      to: "/practice",
      color: "from-purple-500 to-purple-600",
      icon: BookOpen,
      title: "Academic Reading",
      description: "3 academic passages with comprehension tasks"
    }
  ];

  const academicTasks = [
    {
      section: "Listening",
      tasks: [
        { name: "Section 1: Social Needs", description: "Conversation in everyday social context", duration: "10 min" },
        { name: "Section 2: Social Needs", description: "Monologue in everyday social context", duration: "10 min" },
        { name: "Section 3: Educational/Training", description: "Conversation in educational context", duration: "10 min" },
        { name: "Section 4: Educational/Training", description: "Monologue on academic subject", duration: "10 min" }
      ]
    },
    {
      section: "Reading",
      tasks: [
        { name: "Passage 1: Academic Text", description: "Descriptive and factual academic passage", duration: "20 min" },
        { name: "Passage 2: Academic Text", description: "Discursive or argumentative text", duration: "20 min" },
        { name: "Passage 3: Academic Text", description: "Analytical and opinion-based text", duration: "20 min" }
      ]
    },
    {
      section: "Writing",
      tasks: [
        { name: "Task 1: Visual Information", description: "Describe graphs, charts, tables or diagrams", duration: "20 min", words: "150+ words" },
        { name: "Task 2: Essay Writing", description: "Present argument or discussion on given topic", duration: "40 min", words: "250+ words" }
      ]
    },
    {
      section: "Speaking",
      tasks: [
        { name: "Part 1: Introduction", description: "General questions about yourself", duration: "4-5 min" },
        { name: "Part 2: Individual Task", description: "Speak about given topic for 2 minutes", duration: "3-4 min" },
        { name: "Part 3: Discussion", description: "Discussion of abstract ideas", duration: "4-5 min" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-3 mb-4">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">IELTS Academic Test AI</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Master all four academic skills with AI-powered preparation for university and college admissions.
          </p>
        </div>
        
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
              {practiceCards.map((card, index) => (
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

            {/* IELTS Academic Task Structure */}
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">IELTS Academic Test Structure</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Practice authentic IELTS Academic tasks with AI-powered feedback and detailed performance analysis.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {academicTasks.map((section, sectionIndex) => (
                  <Card key={sectionIndex} className="shadow-lg">
                    <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50">
                      <CardTitle className="flex items-center gap-3">
                        {section.section === "Listening" && <Headphones className="w-6 h-6 text-red-600" />}
                        {section.section === "Reading" && <BookOpen className="w-6 h-6 text-orange-600" />}
                        {section.section === "Writing" && <PenTool className="w-6 h-6 text-pink-600" />}
                        {section.section === "Speaking" && <MessageSquare className="w-6 h-6 text-purple-600" />}
                        IELTS {section.section}
                      </CardTitle>
                      <CardDescription>
                        {section.section === "Listening" && "40 questions across 4 sections (30 minutes + 10 minutes transfer)"}
                        {section.section === "Reading" && "40 questions across 3 passages (60 minutes)"}
                        {section.section === "Writing" && "2 tasks with different requirements (60 minutes)"}
                        {section.section === "Speaking" && "Face-to-face interview in 3 parts (11-14 minutes)"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        {section.tasks.map((task, taskIndex) => (
                          <div key={taskIndex} className="p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-sm">{task.name}</h4>
                              <div className="flex gap-2 text-xs">
                                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                  {task.duration}
                                </span>
                                {task.words && (
                                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
                                    {task.words}
                                  </span>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground">{task.description}</p>
                          </div>
                        ))}
                      </div>
                      <Button className="w-full mt-4 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600">
                        <Play className="w-4 h-4 mr-2" />
                        Start {section.section} Practice
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="progress">
            <ProgressDashboard />
          </TabsContent>

          <TabsContent value="ai-coach">
            <div className="text-center py-12">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Brain className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">AI-Powered Academic Tutor</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Get personalized feedback, adaptive learning paths, and real-time coaching 
                specifically designed for academic English proficiency and university admission requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600" asChild>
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
          <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Master IELTS Academic Test?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of learners achieving Band 9 with AI-powered preparation</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/login">
                  <User className="w-5 h-5 mr-2" />
                  Create Free Account
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600" asChild>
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

export default IeltsAcademic;
