
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Headphones, 
  BookOpen, 
  PenTool, 
  Mic, 
  Clock,
  Users,
  Star,
  Play,
  ArrowRight
} from "lucide-react";
import Header from "@/components/Header";

const Practice = () => {
  const navigate = useNavigate();

  const testSections = [
    {
      id: 'listening',
      title: 'Listening',
      icon: Headphones,
      color: 'from-blue-500 to-blue-600',
      tasks: [
        { id: 1, title: 'Problem solving', difficulty: 'Intermediate' },
        { id: 2, title: 'A daily life conversation', difficulty: 'Beginner' },
        { id: 3, title: 'Information', difficulty: 'Advanced' },
        { id: 4, title: 'News item', difficulty: 'Intermediate' },
        { id: 5, title: 'Discussion', difficulty: 'Advanced' },
        { id: 6, title: 'Viewpoints', difficulty: 'Expert' }
      ]
    },
    {
      id: 'reading',
      title: 'Reading',
      icon: BookOpen,
      color: 'from-green-500 to-green-600',
      tasks: [
        { id: 1, title: 'Correspondence', difficulty: 'Beginner' },
        { id: 2, title: 'Apply a Diagram', difficulty: 'Intermediate' },
        { id: 3, title: 'Information', difficulty: 'Advanced' },
        { id: 4, title: 'Viewpoints', difficulty: 'Expert' }
      ]
    },
    {
      id: 'writing',
      title: 'Writing',
      icon: PenTool,
      color: 'from-orange-500 to-orange-600',
      tasks: [
        { id: 1, title: 'Writing an Email', difficulty: 'Intermediate' },
        { id: 2, title: 'Survey Questions', difficulty: 'Advanced' }
      ]
    },
    {
      id: 'speaking',
      title: 'Speaking',
      icon: Mic,
      color: 'from-red-500 to-red-600',
      tasks: [
        { id: 1, title: 'Giving Advice', difficulty: 'Intermediate' },
        { id: 2, title: 'Talking about personal experience', difficulty: 'Beginner' },
        { id: 3, title: 'Describing a Scene', difficulty: 'Intermediate' },
        { id: 4, title: 'Making predictions', difficulty: 'Advanced' },
        { id: 5, title: 'Comparing and Persuading', difficulty: 'Expert' },
        { id: 6, title: 'Dealing with a difficult situation', difficulty: 'Advanced' },
        { id: 7, title: 'Expressing opinions', difficulty: 'Expert' }
      ]
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-blue-100 text-blue-700';
      case 'Advanced': return 'bg-orange-100 text-orange-700';
      case 'Expert': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleTaskClick = (section: string, taskId: number) => {
    navigate(`/practice/${section}/task/${taskId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            CELPIP Practice Tasks
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Master each section with targeted practice tasks. Choose from beginner to expert level challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testSections.map((section) => (
            <Card key={section.id} className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${section.color} shadow-lg`}>
                    <section.icon className="w-8 h-8 text-white" />
                  </div>
                  <Badge variant="outline" className="text-sm">
                    {section.tasks.length} Tasks
                  </Badge>
                </div>
                <CardTitle className="text-2xl">{section.title}</CardTitle>
                <CardDescription>
                  Practice authentic CELPIP {section.title.toLowerCase()} tasks with AI feedback
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {section.tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                      onClick={() => handleTaskClick(section.id, task.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="text-sm font-medium text-gray-500">
                          Task #{task.id}
                        </div>
                        <div className="font-medium">{task.title}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getDifficultyColor(task.difficulty)} variant="secondary">
                          {task.difficulty}
                        </Badge>
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-4 border-t">
                  <Button 
                    className="w-full" 
                    onClick={() => navigate(`/practice/${section.id}`)}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start {section.title} Practice
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Full Length Tests Section */}
        <Card className="mt-12 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-purple-800">Full-Length Mock Tests</CardTitle>
            <CardDescription className="text-purple-600">
              Complete CELPIP simulation with all four sections and comprehensive scoring
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-purple-600">50+</div>
                <div className="text-sm text-muted-foreground">Mock Tests</div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-blue-600">3-4hrs</div>
                <div className="text-sm text-muted-foreground">Duration</div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-green-600">AI</div>
                <div className="text-sm text-muted-foreground">Scoring</div>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <div className="text-2xl font-bold text-orange-600">Instant</div>
                <div className="text-sm text-muted-foreground">Feedback</div>
              </div>
            </div>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              onClick={() => navigate('/mock-tests')}
            >
              View All Mock Tests
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Practice;
