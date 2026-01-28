
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  MessageSquare, 
  PenTool, 
  Headphones,
  Lightbulb,
  Target,
  Clock,
  Star,
  ArrowRight
} from "lucide-react";
import Header from "@/components/Header";

const TipsAndTricks = () => {
  const [activeTab, setActiveTab] = useState("listening");

  const listeningTips = [
    {
      title: "Practice Active Listening",
      description: "Focus on keywords and main ideas rather than trying to understand every word.",
      difficulty: "Beginner",
      icon: <Headphones className="w-5 h-5" />
    },
    {
      title: "Take Notes Strategically",
      description: "Use abbreviations and symbols to quickly jot down key information.",
      difficulty: "Intermediate",
      icon: <PenTool className="w-5 h-5" />
    },
    {
      title: "Predict Content",
      description: "Read questions before listening to anticipate what information you need.",
      difficulty: "Advanced",
      icon: <Target className="w-5 h-5" />
    }
  ];

  const readingTips = [
    {
      title: "Skim First, Detail Later",
      description: "Quickly scan the passage for main ideas before reading in detail.",
      difficulty: "Beginner",
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      title: "Time Management",
      description: "Allocate specific time for each passage and stick to your schedule.",
      difficulty: "Intermediate",
      icon: <Clock className="w-5 h-5" />
    },
    {
      title: "Context Clues",
      description: "Use surrounding text to understand unfamiliar vocabulary.",
      difficulty: "Advanced",
      icon: <Lightbulb className="w-5 h-5" />
    }
  ];

  const writingTips = [
    {
      title: "Plan Before Writing",
      description: "Spend 2-3 minutes outlining your response structure.",
      difficulty: "Beginner",
      icon: <PenTool className="w-5 h-5" />
    },
    {
      title: "Use Transition Words",
      description: "Connect ideas with appropriate linking words and phrases.",
      difficulty: "Intermediate",
      icon: <ArrowRight className="w-5 h-5" />
    },
    {
      title: "Vary Sentence Structure",
      description: "Mix simple, compound, and complex sentences for better flow.",
      difficulty: "Advanced",
      icon: <Star className="w-5 h-5" />
    }
  ];

  const speakingTips = [
    {
      title: "Think Before Speaking",
      description: "Use the preparation time to organize your thoughts and main points.",
      difficulty: "Beginner",
      icon: <MessageSquare className="w-5 h-5" />
    },
    {
      title: "Speak Clearly and Naturally",
      description: "Focus on clear pronunciation rather than speaking too fast.",
      difficulty: "Intermediate",
      icon: <Target className="w-5 h-5" />
    },
    {
      title: "Elaborate with Examples",
      description: "Support your points with specific examples and personal experiences.",
      difficulty: "Advanced",
      icon: <Lightbulb className="w-5 h-5" />
    }
  ];

  const studyArticles = [
    {
      title: "Understanding CELPIP Test Format",
      excerpt: "Complete guide to the CELPIP test structure, timing, and question types.",
      readTime: "5 min read",
      category: "Test Format"
    },
    {
      title: "CELPIP vs IELTS: Which Test Should You Choose?",
      excerpt: "Detailed comparison to help you decide which English proficiency test suits you best.",
      readTime: "8 min read",
      category: "Test Comparison"
    },
    {
      title: "How to Achieve Band 12 in CELPIP",
      excerpt: "Advanced strategies and techniques used by top scorers to achieve maximum scores.",
      readTime: "12 min read",
      category: "Advanced Tips"
    },
    {
      title: "Common CELPIP Mistakes to Avoid",
      excerpt: "Learn from others' mistakes and avoid common pitfalls that lower your score.",
      readTime: "6 min read",
      category: "Common Errors"
    }
  ];

  const renderTipCard = (tip: any, index: number) => (
    <Card key={index} className="h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2">
            {tip.icon}
            <CardTitle className="text-lg">{tip.title}</CardTitle>
          </div>
          <Badge variant={tip.difficulty === "Beginner" ? "secondary" : tip.difficulty === "Intermediate" ? "default" : "destructive"}>
            {tip.difficulty}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-sm leading-relaxed">
          {tip.description}
        </CardDescription>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-4">
            CELPIP Tips & Tricks
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Master the CELPIP test with proven strategies, expert tips, and comprehensive study resources
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <TabsList className="grid grid-cols-4 w-full max-w-2xl mx-auto mb-8">
            <TabsTrigger value="listening">
              <Headphones className="w-4 h-4 mr-2" />
              Listening
            </TabsTrigger>
            <TabsTrigger value="reading">
              <BookOpen className="w-4 h-4 mr-2" />
              Reading
            </TabsTrigger>
            <TabsTrigger value="writing">
              <PenTool className="w-4 h-4 mr-2" />
              Writing
            </TabsTrigger>
            <TabsTrigger value="speaking">
              <MessageSquare className="w-4 h-4 mr-2" />
              Speaking
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listening">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listeningTips.map((tip, index) => renderTipCard(tip, index))}
            </div>
          </TabsContent>

          <TabsContent value="reading">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {readingTips.map((tip, index) => renderTipCard(tip, index))}
            </div>
          </TabsContent>

          <TabsContent value="writing">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {writingTips.map((tip, index) => renderTipCard(tip, index))}
            </div>
          </TabsContent>

          <TabsContent value="speaking">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {speakingTips.map((tip, index) => renderTipCard(tip, index))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Study Articles Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Study Articles</h2>
            <p className="text-muted-foreground">
              In-depth guides and resources to help you understand every aspect of the CELPIP test
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {studyArticles.map((article, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl hover:text-blue-600 transition-colors">
                      {article.title}
                    </CardTitle>
                    <Badge variant="outline">{article.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 leading-relaxed">
                    {article.excerpt}
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{article.readTime}</span>
                    <Button variant="ghost" size="sm">
                      Read Article
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Practice?</h2>
            <p className="text-xl mb-8 opacity-90">
              Apply these tips and tricks in our AI-powered practice tests
            </p>
            <Button size="lg" variant="secondary">
              Start Practice Test
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TipsAndTricks;
