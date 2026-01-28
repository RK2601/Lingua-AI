
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CheckCircle, 
  XCircle, 
  Pin, 
  PinOff, 
  Brain, 
  Target, 
  TrendingUp,
  Calendar,
  Clock,
  Star,
  AlertCircle,
  Lightbulb
} from "lucide-react";

interface TestResult {
  id: string;
  testName: string;
  testType: 'full' | 'speaking' | 'writing' | 'reading' | 'listening';
  date: string;
  duration: string;
  overallScore: number;
  sectionScores: {
    section: string;
    score: number;
    maxScore: number;
  }[];
  questions: {
    id: string;
    section: string;
    question: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    explanation: string;
    aiTips: string[];
  }[];
}

interface TestReviewProps {
  testResults: TestResult[];
  onPinTip?: (testId: string, questionId: string, tip: string) => void;
}

const TestReview = ({ testResults, onPinTip }: TestReviewProps) => {
  const [selectedTest, setSelectedTest] = useState<TestResult | null>(null);
  const [pinnedTips, setPinnedTips] = useState<Set<string>>(new Set());
  const [filterSection, setFilterSection] = useState<string>('all');

  const handlePinTip = (testId: string, questionId: string, tip: string) => {
    const tipId = `${testId}-${questionId}-${tip}`;
    const newPinnedTips = new Set(pinnedTips);
    
    if (newPinnedTips.has(tipId)) {
      newPinnedTips.delete(tipId);
    } else {
      newPinnedTips.add(tipId);
    }
    
    setPinnedTips(newPinnedTips);
    onPinTip?.(testId, questionId, tip);
  };

  const getTipId = (testId: string, questionId: string, tip: string) => 
    `${testId}-${questionId}-${tip}`;

  const getScoreColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTestTypeIcon = (type: string) => {
    const icons = {
      full: '🎯',
      speaking: '🗣️',
      writing: '✍️',
      reading: '📖',
      listening: '👂'
    };
    return icons[type as keyof typeof icons] || '📝';
  };

  if (selectedTest) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{selectedTest.testName}</h2>
            <p className="text-muted-foreground">
              {getTestTypeIcon(selectedTest.testType)} {selectedTest.testType} Test • {selectedTest.date}
            </p>
          </div>
          <Button variant="outline" onClick={() => setSelectedTest(null)}>
            Back to Test List
          </Button>
        </div>

        <Card className="bg-gradient-to-r from-blue-50 to-green-50">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Test Performance Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{selectedTest.overallScore}</div>
                <div className="text-sm text-muted-foreground">Overall Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{selectedTest.duration}</div>
                <div className="text-sm text-muted-foreground">Duration</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {selectedTest.questions.filter(q => q.isCorrect).length}
                </div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {selectedTest.questions.filter(q => !q.isCorrect).length}
                </div>
                <div className="text-sm text-muted-foreground">Incorrect</div>
              </div>
            </div>

            <div className="space-y-2">
              {selectedTest.sectionScores.map((section, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="capitalize">{section.section}</span>
                  <div className="flex items-center space-x-2">
                    <span className={`font-medium ${getScoreColor(section.score, section.maxScore)}`}>
                      {section.score}/{section.maxScore}
                    </span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(section.score / section.maxScore) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">All Questions</TabsTrigger>
            <TabsTrigger value="correct">Correct</TabsTrigger>
            <TabsTrigger value="incorrect">Incorrect</TabsTrigger>
            <TabsTrigger value="speaking">Speaking</TabsTrigger>
            <TabsTrigger value="writing">Writing</TabsTrigger>
            <TabsTrigger value="reading">Reading</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <QuestionsList 
              questions={selectedTest.questions}
              pinnedTips={pinnedTips}
              onPinTip={(qId, tip) => handlePinTip(selectedTest.id, qId, tip)}
              getTipId={(qId, tip) => getTipId(selectedTest.id, qId, tip)}
            />
          </TabsContent>

          <TabsContent value="correct">
            <QuestionsList 
              questions={selectedTest.questions.filter(q => q.isCorrect)}
              pinnedTips={pinnedTips}
              onPinTip={(qId, tip) => handlePinTip(selectedTest.id, qId, tip)}
              getTipId={(qId, tip) => getTipId(selectedTest.id, qId, tip)}
            />
          </TabsContent>

          <TabsContent value="incorrect">
            <QuestionsList 
              questions={selectedTest.questions.filter(q => !q.isCorrect)}
              pinnedTips={pinnedTips}
              onPinTip={(qId, tip) => handlePinTip(selectedTest.id, qId, tip)}
              getTipId={(qId, tip) => getTipId(selectedTest.id, qId, tip)}
            />
          </TabsContent>

          {['speaking', 'writing', 'reading'].map(section => (
            <TabsContent key={section} value={section}>
              <QuestionsList 
                questions={selectedTest.questions.filter(q => q.section === section)}
                pinnedTips={pinnedTips}
                onPinTip={(qId, tip) => handlePinTip(selectedTest.id, qId, tip)}
                getTipId={(qId, tip) => getTipId(selectedTest.id, qId, tip)}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Your Test History</h2>
        <p className="text-muted-foreground">
          Review your past tests, analyze mistakes, and track your progress
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testResults.map((test) => (
          <Card key={test.id} className="hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedTest(test)}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{test.testName}</CardTitle>
                <span className="text-2xl">{getTestTypeIcon(test.testType)}</span>
              </div>
              <CardDescription className="capitalize">
                {test.testType} Test
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {test.date}
                </span>
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {test.duration}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span>Score</span>
                <Badge className="bg-blue-100 text-blue-700">
                  {test.overallScore}/10
                </Badge>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center text-green-600">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  {test.questions.filter(q => q.isCorrect).length} Correct
                </span>
                <span className="flex items-center text-red-600">
                  <XCircle className="w-4 h-4 mr-1" />
                  {test.questions.filter(q => !q.isCorrect).length} Incorrect
                </span>
              </div>

              <Button className="w-full" variant="outline">
                Review Test
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const QuestionsList = ({ questions, pinnedTips, onPinTip, getTipId }: any) => (
  <div className="space-y-4">
    {questions.map((question: any) => (
      <Card key={question.id} className={`${question.isCorrect ? 'border-green-200' : 'border-red-200'}`}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg flex items-center">
                {question.isCorrect ? (
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600 mr-2" />
                )}
                {question.section.charAt(0).toUpperCase() + question.section.slice(1)} Question
              </CardTitle>
              <CardDescription className="mt-2 whitespace-pre-wrap">
                {question.question}
              </CardDescription>
            </div>
            <Badge className={`${question.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {question.isCorrect ? 'Correct' : 'Incorrect'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium mb-2">Your Answer:</h4>
              <p className="text-sm p-3 bg-blue-50 rounded-lg whitespace-pre-wrap">
                {question.userAnswer}
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Correct Answer:</h4>
              <p className="text-sm p-3 bg-green-50 rounded-lg whitespace-pre-wrap">
                {question.correctAnswer || "—"}
              </p>
            </div>
          </div>

          {!question.isCorrect && (
            <div className="p-3 bg-yellow-50 rounded-lg">
              <h4 className="font-medium mb-2 flex items-center">
                <AlertCircle className="w-4 h-4 text-yellow-600 mr-2" />
                Explanation:
              </h4>
              <p className="text-sm text-yellow-800">{question.explanation}</p>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-medium flex items-center">
              <Brain className="w-4 h-4 text-purple-600 mr-2" />
              AI-Powered Tips:
            </h4>
            <div className="space-y-2">
              {(question.aiTips?.length ? question.aiTips : ["No tips available yet."]).map(
                (tip: string, index: number) => {
                const tipId = getTipId(question.id, tip);
                const isPinned = pinnedTips.has(tipId);
                
                return (
                  <div key={index} className="flex items-start justify-between p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-start space-x-2 flex-1">
                      <Lightbulb className="w-4 h-4 text-purple-600 mt-0.5" />
                      <p className="text-sm text-purple-800">{tip}</p>
                    </div>
                    {tip !== "No tips available yet." && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onPinTip(question.id, tip)}
                        className={isPinned ? 'text-yellow-600' : 'text-gray-400'}
                      >
                        {isPinned ? <Pin className="w-4 h-4" /> : <PinOff className="w-4 h-4" />}
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
);

export default TestReview;
