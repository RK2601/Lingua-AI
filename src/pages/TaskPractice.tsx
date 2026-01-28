
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowLeft,
  Clock, 
  Mic, 
  MicOff,
  Play,
  Pause,
  Volume2,
  FileText,
  CheckCircle,
  Target,
  Lightbulb
} from "lucide-react";
import Header from "@/components/Header";

const TaskPractice = () => {
  const { section, taskId } = useParams();
  const navigate = useNavigate();
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes
  const [isRecording, setIsRecording] = useState(false);
  const [userResponse, setUserResponse] = useState("");
  const [showInstructions, setShowInstructions] = useState(true);

  const taskData = {
    listening: {
      1: {
        title: "Problem Solving",
        instruction: "Listen to a conversation between two people discussing a problem. Then answer questions about the problem and potential solutions.",
        content: "You will hear a conversation between Sarah and Mike about planning their office party...",
        duration: "8-10 minutes",
        questions: 8
      }
    },
    writing: {
      1: {
        title: "Writing an Email",
        instruction: "Read the following message. Write an email to the internet provider's customer service department in about 150-200 words.",
        content: "You recently signed up for a home internet service with a one-year contract. However, you have experienced several issues, including frequent connection drops, slow speeds, and poor customer service.\n\nWrite an email to the internet provider's customer service department in about 150-200 words. Your email should do the following:\n\n- Explain the problems you've experienced with the internet connection\n- Describe the impact of slow speeds and connection drops on your daily activities\n- Express your dissatisfaction with customer service\n- Request specific actions to address these concerns or ask for a refund",
        duration: "27 minutes",
        wordLimit: "150-200 words"
      }
    },
    speaking: {
      1: {
        title: "Giving Advice",
        instruction: "Your friend is asking for advice about a situation. Listen to the situation and give your friend advice.",
        content: "Your friend tells you: 'I've been offered two jobs - one pays more but requires long hours and travel, the other pays less but has better work-life balance. I'm not sure which one to choose.'",
        duration: "90 seconds preparation + 90 seconds response",
        preparationTime: 90,
        responseTime: 90
      }
    },
    reading: {
      1: {
        title: "Correspondence",
        instruction: "Read the following email and answer the questions.",
        content: "From: marketing@techcorp.com\nTo: all-staff@techcorp.com\nSubject: New Office Policy Updates\n\nDear Team,\n\nWe are implementing several new policies effective next Monday...",
        duration: "11-13 minutes",
        questions: 11
      }
    }
  };

  const currentTask = taskData[section as keyof typeof taskData]?.[taskId as keyof any];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartTask = () => {
    setShowInstructions(false);
  };

  const handleSubmit = () => {
    // Navigate to results page with mock data
    navigate('/practice/results', { 
      state: { 
        section, 
        taskId, 
        response: userResponse,
        score: Math.floor(Math.random() * 3) + 8 // Mock score 8-10
      } 
    });
  };

  if (!currentTask) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Task Not Found</h2>
          <Button onClick={() => navigate('/practice')}>
            Back to Practice
          </Button>
        </div>
      </div>
    );
  }

  if (showInstructions) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <Header />
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="mb-6">
            <Button variant="outline" onClick={() => navigate('/practice')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Practice
            </Button>
          </div>

          <Card className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-green-500 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl capitalize">{section} - Task {taskId}</CardTitle>
                  <CardDescription className="text-blue-100">
                    {currentTask.title}
                  </CardDescription>
                </div>
                <Badge className="bg-white text-blue-600">
                  {currentTask.duration}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-blue-500" />
                    Instructions
                  </h3>
                  <p className="text-gray-700 leading-relaxed bg-blue-50 p-4 rounded-lg">
                    {currentTask.instruction}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-green-500" />
                    Task Content
                  </h3>
                  <div className="bg-gray-50 p-6 rounded-lg border">
                    <p className="whitespace-pre-line leading-relaxed">
                      {currentTask.content}
                    </p>
                  </div>
                </div>

                {currentTask.wordLimit && (
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <div className="flex items-center">
                      <Lightbulb className="w-5 h-5 text-yellow-600 mr-2" />
                      <span className="font-medium text-yellow-800">
                        Word Limit: {currentTask.wordLimit}
                      </span>
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <Button 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                    onClick={handleStartTask}
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Start Task
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Timer and Progress Header */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-green-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Badge className="bg-blue-100 text-blue-700 capitalize">
                  {section} - Task {taskId}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {currentTask.title}
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="font-mono text-lg font-semibold text-orange-600">
                    {formatTime(timeRemaining)}
                  </span>
                </div>
              </div>
            </div>
            <Progress value={(1800 - timeRemaining) / 1800 * 100} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Task Area */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>{currentTask.title}</CardTitle>
                <CardDescription>{currentTask.instruction}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Task Content */}
                <div className="p-6 bg-gray-50 rounded-lg">
                  <p className="whitespace-pre-line leading-relaxed">
                    {currentTask.content}
                  </p>
                </div>

                {/* Response Area */}
                {section === 'writing' && (
                  <div className="space-y-4">
                    <div className="border rounded-lg">
                      <div className="p-3 bg-gray-50 border-b flex items-center justify-between">
                        <span className="text-sm font-medium">Your Response</span>
                        <span className="text-sm text-muted-foreground">
                          {userResponse.split(' ').filter(w => w).length} words
                        </span>
                      </div>
                      <Textarea
                        placeholder="Type your response here..."
                        className="min-h-[300px] border-0 resize-none focus:ring-0"
                        value={userResponse}
                        onChange={(e) => setUserResponse(e.target.value)}
                      />
                    </div>
                  </div>
                )}

                {section === 'speaking' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center space-x-4 p-6 bg-blue-50 rounded-lg">
                      <Button
                        size="lg"
                        variant={isRecording ? "destructive" : "default"}
                        onClick={() => setIsRecording(!isRecording)}
                        className="w-32"
                      >
                        {isRecording ? (
                          <>
                            <MicOff className="w-5 h-5 mr-2" />
                            Stop
                          </>
                        ) : (
                          <>
                            <Mic className="w-5 h-5 mr-2" />
                            Record
                          </>
                        )}
                      </Button>
                      {isRecording && (
                        <div className="flex items-center space-x-2 text-red-600">
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                          <span className="font-medium">Recording...</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {(section === 'listening' || section === 'reading') && (
                  <div className="space-y-4">
                    {section === 'listening' && (
                      <div className="flex items-center justify-center space-x-4 p-6 bg-green-50 rounded-lg">
                        <Button size="lg" className="bg-green-600 hover:bg-green-700">
                          <Play className="w-5 h-5 mr-2" />
                          Play Audio
                        </Button>
                        <Button variant="outline" size="lg">
                          <Volume2 className="w-5 h-5 mr-2" />
                          Volume
                        </Button>
                      </div>
                    )}
                    
                    <div className="space-y-3">
                      <h4 className="font-medium">Sample Question:</h4>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="mb-3">What is the main problem discussed in the conversation?</p>
                        <div className="space-y-2">
                          {['Technical difficulties with equipment', 'Budget constraints for the project', 'Scheduling conflicts with team members', 'Communication issues between departments'].map((option, index) => (
                            <label key={index} className="flex items-center space-x-3 cursor-pointer">
                              <input type="radio" name="answer" className="w-4 h-4" />
                              <span>{option}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-4">
                  <Button 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                    onClick={handleSubmit}
                  >
                    Submit Response
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Task Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span>Time Used</span>
                  <span className="font-medium">{formatTime(1800 - timeRemaining)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Time Remaining</span>
                  <span className="font-medium text-orange-600">{formatTime(timeRemaining)}</span>
                </div>
                <Progress value={(1800 - timeRemaining) / 1800 * 100} className="h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
                  Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-blue-800">
                      <strong>Structure:</strong> Use clear introduction, body, and conclusion
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-green-800">
                      <strong>Language:</strong> Use appropriate formal/informal tone
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-purple-800">
                      <strong>Time:</strong> Leave 2-3 minutes for review
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskPractice;
