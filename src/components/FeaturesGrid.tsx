
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  MessageSquare, 
  PenTool, 
  Headphones, 
  BookOpen,
  Brain,
  Target,
  Trophy,
  Zap,
  Star,
  PlayCircle
} from "lucide-react";

const FeaturesGrid = () => {
  const features = [
    {
      icon: MessageSquare,
      title: "AI Speaking Coach",
      description: "Real-time pronunciation feedback and fluency analysis",
      badge: "Live Feedback",
      gradient: "from-blue-500 to-cyan-500",
      link: "/speaking-coach"
    },
    {
      icon: PenTool,
      title: "Smart Writing Evaluator",
      description: "Instant grammar, structure, and coherence assessment",
      badge: "Band Scoring",
      gradient: "from-green-500 to-emerald-500",
      link: "/practice"
    },
    {
      icon: Headphones,
      title: "Adaptive Listening",
      description: "Dynamic difficulty adjustment based on comprehension",
      badge: "Personalized",
      gradient: "from-purple-500 to-violet-500",
      link: "/practice"
    },
    {
      icon: BookOpen,
      title: "Reading Analyzer",
      description: "Track comprehension gaps and vocabulary weaknesses",
      badge: "Analytics",
      gradient: "from-orange-500 to-red-500",
      link: "/practice"
    },
    {
      icon: Brain,
      title: "Clue Cards System",
      description: "AI-powered hints when you're stuck on questions",
      badge: "Smart Help",
      gradient: "from-pink-500 to-rose-500",
      link: "/practice"
    },
    {
      icon: Trophy,
      title: "Gamified Learning",
      description: "XP points, achievements, and progress visualization",
      badge: "Engaging",
      gradient: "from-yellow-500 to-amber-500",
      link: "/practice"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${feature.gradient} shadow-lg`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <Badge variant="secondary" className="text-xs">
                {feature.badge}
              </Badge>
            </div>
            <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
              {feature.title}
            </CardTitle>
            <CardDescription className="text-sm">
              {feature.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="ghost" size="sm" className="w-full group-hover:bg-blue-50 group-hover:text-blue-600" asChild>
              <Link to={feature.link}>
                <PlayCircle className="w-4 h-4 mr-2" />
                Try Now
              </Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default FeaturesGrid;
