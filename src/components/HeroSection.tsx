
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Play, Target, Trophy, Zap, User } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="text-center py-12">
      <Badge className="mb-4 bg-gradient-to-r from-blue-500 to-green-500 text-white">
        🚀 AI-Powered CELPIP Preparation
      </Badge>
      
      <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
        Master CELPIP with
        <br />
        Your Personal AI Tutor
      </h1>
      
      <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
        Experience authentic CELPIP test simulation with intelligent feedback, 
        adaptive learning, and gamified progress tracking. Get personalized coaching 
        to achieve your target Band 12.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
        <Button size="lg" className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700" asChild>
          <Link to="/practice">
            <Play className="w-5 h-5 mr-2" />
            Start Free Practice Test
          </Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link to="/dashboard">
            <Target className="w-5 h-5 mr-2" />
            View Learning Path
          </Link>
        </Button>
      </div>

      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6 border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Your Progress</h3>
          <Badge variant="secondary" className="bg-green-100 text-green-700">
            <Trophy className="w-3 h-3 mr-1" />
            Level 7
          </Badge>
        </div>
        <Progress value={72} className="mb-3" />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Current: Band 7.5</span>
          <span>Target: Band 12</span>
        </div>
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center text-sm text-blue-700">
            <Zap className="w-4 h-4 mr-2" />
            <span>Next AI coaching session: Writing improvement</span>
          </div>
        </div>
        <Button className="w-full mt-4" variant="outline" asChild>
          <Link to="/login">
            <User className="w-4 h-4 mr-2" />
            Sign Up to Track Progress
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
