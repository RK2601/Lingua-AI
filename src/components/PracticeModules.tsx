
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, 
  PenTool, 
  Headphones, 
  BookOpen,
  Clock,
  Star,
  PlayCircle,
  CheckCircle
} from "lucide-react";

const PracticeModules = () => {
  const modules = [
    {
      icon: MessageSquare,
      title: "Speaking Practice",
      description: "8 speaking tasks with AI pronunciation feedback",
      progress: 65,
      timeEstimate: "45 min",
      difficulty: "Intermediate",
      status: "In Progress",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: PenTool,
      title: "Writing Tasks",
      description: "Email writing and survey response practice",
      progress: 90,
      timeEstimate: "60 min",
      difficulty: "Advanced",
      status: "Almost Complete",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Headphones,
      title: "Listening Comprehension",
      description: "Problem solving and information listening",
      progress: 40,
      timeEstimate: "50 min",
      difficulty: "Beginner",
      status: "Started",
      gradient: "from-purple-500 to-violet-500"
    },
    {
      icon: BookOpen,
      title: "Reading Passages",
      description: "Correspondence and information reading tasks",
      progress: 25,
      timeEstimate: "55 min",
      difficulty: "Intermediate",
      status: "New",
      gradient: "from-orange-500 to-red-500"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Complete": return "bg-green-100 text-green-700";
      case "Almost Complete": return "bg-blue-100 text-blue-700";
      case "In Progress": return "bg-yellow-100 text-yellow-700";
      case "Started": return "bg-purple-100 text-purple-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Practice Modules</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Complete authentic CELPIP practice tests with real-time AI feedback and personalized improvement suggestions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {modules.map((module, index) => (
          <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${module.gradient} shadow-lg`}>
                  <module.icon className="w-6 h-6 text-white" />
                </div>
                <Badge className={getStatusColor(module.status)}>
                  {module.status}
                </Badge>
              </div>
              
              <CardTitle className="text-xl mb-2">{module.title}</CardTitle>
              <CardDescription className="text-sm mb-4">
                {module.description}
              </CardDescription>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{module.progress}%</span>
                </div>
                <Progress value={module.progress} className="h-2" />
                
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="w-4 h-4 mr-1" />
                    {module.timeEstimate}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {module.difficulty}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="flex gap-2">
                <Button className="flex-1 group-hover:bg-blue-600">
                  <PlayCircle className="w-4 h-4 mr-2" />
                  {module.progress > 0 ? "Continue" : "Start"}
                </Button>
                {module.progress > 0 && (
                  <Button variant="outline" size="icon">
                    <Star className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-0">
        <CardContent className="p-8 text-center">
          <div className="bg-gradient-to-r from-blue-500 to-green-500 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Complete Mock Test</h3>
          <p className="text-muted-foreground mb-6">
            Take a full-length CELPIP practice test with all four modules and get comprehensive AI feedback.
          </p>
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700">
            <PlayCircle className="w-5 h-5 mr-2" />
            Start Full Mock Test (3 hours)
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PracticeModules;
