import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Clock, 
  Volume2, 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  SkipForward,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  BookOpen,
  Star,
  Trophy,
  Lightbulb,
  Brain,
  Target
} from "lucide-react";
import { testQuestions, TestQuestion } from "@/data/testContent";
import { AudioRecorderService, formatDuration } from "@/services/audioRecorder";
import { AIEvaluator, EvaluationResult } from "@/services/aiEvaluator";
import { saveTestResultFeedback, startTestAttempt, submitTestAttempt } from "@/lib/api";
import { ProgressTracker } from "@/services/progressTracker";

interface TestInterfaceProps {
  initialSection?: string;
  onTestComplete?: (results: any) => void;
}

export const TestInterface = ({ initialSection = "speaking", onTestComplete }: TestInterfaceProps) => {
  const [currentSection, setCurrentSection] = useState(initialSection);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(900);
  const [preparationTime, setPreparationTime] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userResponse, setUserResponse] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showClueCard, setShowClueCard] = useState(false);
  const [currentEvaluation, setCurrentEvaluation] = useState<EvaluationResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [evaluations, setEvaluations] = useState<Record<string, EvaluationResult>>({});
  
  const audioRecorderRef = useRef<AudioRecorderService | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const preparationTimerRef = useRef<NodeJS.Timeout | null>(null);

  const sectionQuestions = testQuestions.filter(q => q.type === currentSection);
  const currentQuestion = sectionQuestions[currentQuestionIndex];

  useEffect(() => {
    // Initialize audio recorder
    audioRecorderRef.current = new AudioRecorderService({
      onStateChange: (state) => {
        setIsRecording(state.isRecording && !state.isPaused);
        setIsPaused(state.isPaused);
        if (state.audioBlob) {
          setAudioBlob(state.audioBlob);
        }
      },
      onError: (error) => {
        console.error("Recording error:", error);
      }
    });

    return () => {
      audioRecorderRef.current?.cleanup();
      if (timerRef.current) clearInterval(timerRef.current);
      if (preparationTimerRef.current) clearInterval(preparationTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const startAttempt = async () => {
      try {
        const result = await startTestAttempt({
          testType: "component",
          section: initialSection,
        });
        setAttemptId(result.attemptId);
      } catch (error) {
        console.error("Failed to start test attempt:", error);
      }
    };
    startAttempt();
  }, [initialSection]);

  useEffect(() => {
    // Start main timer
    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentSection]);

  useEffect(() => {
    // Handle preparation time for speaking questions
    if (currentQuestion?.preparationTime && currentSection === 'speaking') {
      setPreparationTime(currentQuestion.preparationTime);
      
      preparationTimerRef.current = setInterval(() => {
        setPreparationTime(prev => {
          if (prev <= 1) {
            if (preparationTimerRef.current) clearInterval(preparationTimerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (preparationTimerRef.current) clearInterval(preparationTimerRef.current);
    };
  }, [currentQuestion]);

  const handleTimeUp = () => {
    // Auto-submit when time is up
    handleSubmitResponse();
  };

  const handleRecordToggle = async () => {
    if (!audioRecorderRef.current) return;

    if (isRecording) {
      audioRecorderRef.current.stopRecording();
    } else {
      const initialized = await audioRecorderRef.current.initialize();
      if (initialized) {
        audioRecorderRef.current.startRecording();
      }
    }
  };

  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
    // In a real app, this would control audio playback
  };

  const handleSubmitResponse = async () => {
    if (!currentQuestion) return;

    setIsEvaluating(true);

    try {
      let evaluation: EvaluationResult;
      let response = userResponse;

      if (currentSection === 'speaking' && audioBlob) {
        // Transcribe audio first
        response = await audioRecorderRef.current?.transcribeAudio(audioBlob) || "";
        evaluation = await AIEvaluator.evaluateSpeaking(
          response,
          currentQuestion.task,
          currentQuestion.question || currentQuestion.task
        );
      } else if (currentSection === 'writing') {
        evaluation = await AIEvaluator.evaluateWriting(
          userResponse,
          currentQuestion.task,
          currentQuestion.question || currentQuestion.task
        );
      } else {
        // For reading/listening, simple scoring based on correctness
        const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
        evaluation = {
          overallScore: isCorrect ? 9.0 : 6.0,
          bandScore: isCorrect ? 10 : 6,
          criteria: {
            fluency: 0,
            vocabulary: 0,
            grammar: 0,
            pronunciation: 0,
            coherence: 0,
            taskFulfillment: isCorrect ? 10 : 5
          },
          feedback: isCorrect ? "Correct answer! Well done." : "Incorrect. Review the passage/audio carefully.",
          strengths: isCorrect ? ["Good comprehension skills"] : [],
          improvements: isCorrect ? [] : ["Practice reading/listening comprehension"],
          specificTips: ["Focus on key information", "Practice time management"]
        };
      }

      setCurrentEvaluation(evaluation);
      
      // Store detailed result for test review
      const questionResult = {
        id: currentQuestion.id,
        section: currentSection,
        question: currentQuestion.question,
        userAnswer: currentSection === 'speaking' ? response : (selectedAnswer || userResponse),
        correctAnswer: currentQuestion.correctAnswer || "Model response available",
        isCorrect: currentSection === 'speaking' || currentSection === 'writing' ? 
          evaluation.overallScore >= 7 : selectedAnswer === currentQuestion.correctAnswer,
        explanation: evaluation.feedback,
        aiTips: evaluation.specificTips || []
      };

      // Add to test results
      setTestResults(prev => [...prev, questionResult]);
      setAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: currentSection === 'speaking' ? response : (selectedAnswer || userResponse),
      }));
      setEvaluations(prev => ({
        ...prev,
        [currentQuestion.id]: evaluation,
      }));

      // Store result for progress tracking
      const testResult = {
        testId: currentQuestion.id,
        date: new Date(),
        section: currentSection,
        score: evaluation.overallScore,
        bandScore: evaluation.bandScore,
        timeSpent: currentSection === 'speaking' ? (currentQuestion.responseTime || 60) : 15,
        feedback: evaluation.feedback,
        strengths: evaluation.strengths,
        improvements: evaluation.improvements
      };

      // Update progress (in a real app, this would be saved to database)
      console.log("Test result:", testResult);

    } catch (error) {
      console.error("Evaluation error:", error);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleNextQuestion = async () => {
    if (currentQuestionIndex < sectionQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserResponse("");
      setSelectedAnswer("");
      setCurrentEvaluation(null);
      setAudioBlob(null);
    } else {
      // Move to next section or complete test
      const sections = ['speaking', 'writing', 'reading', 'listening'];
      const currentSectionIndex = sections.indexOf(currentSection);
      
      if (currentSectionIndex < sections.length - 1) {
        setCurrentSection(sections[currentSectionIndex + 1]);
        setCurrentQuestionIndex(0);
        setUserResponse("");
        setSelectedAnswer("");
        setCurrentEvaluation(null);
      } else {
        // Test complete - pass detailed results
        let resultId: string | null = null;
        if (attemptId) {
          try {
            const submitResult = await submitTestAttempt({
              attemptId,
              answers,
            });
            resultId = submitResult.resultId;

            const evaluationEntries = Object.entries(evaluations);
            const avgScore =
              evaluationEntries.length > 0
                ? evaluationEntries.reduce((sum, [, evalResult]) => sum + evalResult.overallScore, 0) /
                  evaluationEntries.length
                : 0;

            const scoreBySection: Record<string, number[]> = {};
            evaluationEntries.forEach(([questionId, evalResult]) => {
              const question = testResults.find((result) => result.id === questionId);
              const section = question?.section ?? currentSection;
              scoreBySection[section] = scoreBySection[section] || [];
              scoreBySection[section].push(evalResult.overallScore);
            });

            const sectionScores = Object.entries(scoreBySection).map(([section, scores]) => ({
              section,
              score: scores.reduce((sum, value) => sum + value, 0) / scores.length,
              maxScore: 12,
            }));

            const questionTips: Record<string, string[]> = {};
            const perQuestionCriteria: Record<string, EvaluationResult["criteria"]> = {};
            const criteriaTotals: Record<string, number> = {};
            const strengths = new Set<string>();
            const improvements = new Set<string>();
            const specificTips = new Set<string>();

            evaluationEntries.forEach(([questionId, evalResult]) => {
              questionTips[questionId] = evalResult.specificTips ?? [];
              perQuestionCriteria[questionId] = evalResult.criteria;
              Object.entries(evalResult.criteria).forEach(([key, value]) => {
                criteriaTotals[key] = (criteriaTotals[key] ?? 0) + (value ?? 0);
              });
              evalResult.strengths?.forEach((item) => strengths.add(item));
              evalResult.improvements?.forEach((item) => improvements.add(item));
              evalResult.specificTips?.forEach((item) => specificTips.add(item));
            });

            const criteriaAverage =
              evaluationEntries.length > 0
                ? Object.fromEntries(
                    Object.entries(criteriaTotals).map(([key, total]) => [
                      key,
                      total / evaluationEntries.length,
                    ])
                  )
                : {};

            await saveTestResultFeedback(resultId, {
              aiFeedback: {
                questionTips,
                criteria: criteriaAverage,
                strengths: Array.from(strengths),
                improvements: Array.from(improvements),
                specificTips: Array.from(specificTips),
                sectionScores,
              },
              detailedScores: {
                criteria: criteriaAverage,
                perQuestionCriteria,
                sectionScores,
              },
              scores: {
                overall: avgScore,
              },
            });
          } catch (error) {
            console.error("Failed to submit test attempt:", error);
          }
        }

        const finalResults = {
          id: `test-${Date.now()}`,
          testName: `${initialSection === 'speaking' ? 'Section' : 'Full'} Test - ${new Date().toLocaleDateString()}`,
          testType: initialSection,
          date: new Date().toLocaleDateString(),
          duration: formatTime(900 - timeRemaining),
          overallScore: 8.5,
          sectionScores: [
            { section: currentSection, score: 8, maxScore: 10 }
          ],
          questions: testResults,
          sections: sections,
          totalScore: 8.5,
          completionTime: new Date(),
          resultId,
        };
        
        onTestComplete?.(finalResults);
      }
    }
  };

  const handleGetClue = () => {
    setShowClueCard(true);
  };

  const getClueCardContent = () => {
    if (!currentQuestion) return "";

    const clues = {
      'Giving Advice': "Structure: 'I think you should...' + reason. Use modal verbs: could, might, should.",
      'Personal Experience': "Use past tense. Include: What happened? How did you feel? What did you learn?",
      'Describing a Scene': "Describe: People, actions, location, mood. Use present continuous tense.",
      'Making Predictions': "Use future tense. Include: will, going to, might. Give reasons for predictions.",
      'Writing an Email': "Structure: Greeting → Purpose → Main content → Closing. Match formality to context.",
      'Reading Comprehension': "Look for topic sentences. Pay attention to transition words: however, therefore, moreover.",
      'Listening': "Focus on keywords. Listen for specific information, not every word."
    };

    return clues[currentQuestion.task as keyof typeof clues] || "Focus on the task requirements and manage your time effectively.";
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!currentQuestion) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-16 h-16 mx-auto text-orange-500 mb-4" />
        <h2 className="text-2xl font-bold mb-4">No Questions Available</h2>
        <p className="text-muted-foreground">Please check your test configuration.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Test Header */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Badge className="bg-blue-100 text-blue-700 capitalize">
                {currentSection} Test
              </Badge>
              <span className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {sectionQuestions.length}
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-orange-500" />
                <span className="font-mono text-lg font-semibold text-orange-600">
                  {formatTime(timeRemaining)}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={handleGetClue}>
                <HelpCircle className="w-4 h-4 mr-2" />
                Clue Card
              </Button>
            </div>
          </div>
          <Progress value={((currentQuestionIndex + 1) / sectionQuestions.length) * 100} className="h-2" />
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {currentQuestion.task}
                <Badge variant="outline">
                  {currentSection === 'speaking' && <Mic className="w-3 h-3 mr-1" />}
                  {currentSection === 'listening' && <Volume2 className="w-3 h-3 mr-1" />}
                  {currentSection === 'writing' && <BookOpen className="w-3 h-3 mr-1" />}
                  {currentSection === 'reading' && <BookOpen className="w-3 h-3 mr-1" />}
                  Live
                </Badge>
              </CardTitle>
              <CardDescription>{currentQuestion.instructions}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Question Content */}
              <div className="p-6 bg-gray-50 rounded-lg">
                <p className="text-lg leading-relaxed">{currentQuestion.question}</p>
                {currentQuestion.content && (
                  <div className="mt-4 p-4 bg-white rounded border max-h-64 overflow-y-auto">
                    <p className="leading-relaxed whitespace-pre-line">{currentQuestion.content}</p>
                  </div>
                )}
              </div>

              {/* Section-specific Controls */}
              {currentSection === 'speaking' && (
                <div className="space-y-4">
                  {preparationTime > 0 && (
                    <div className="text-center p-4 bg-yellow-50 rounded-lg">
                      <p className="text-sm text-yellow-800 mb-2">Preparation Time</p>
                      <div className="text-3xl font-mono font-bold text-yellow-600">
                        {formatTime(preparationTime)}
                      </div>
                      <p className="text-xs text-yellow-700 mt-2">Use this time to organize your thoughts</p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-center space-x-4 p-6 bg-blue-50 rounded-lg">
                    <Button
                      size="lg"
                      variant={isRecording ? "destructive" : "default"}
                      onClick={handleRecordToggle}
                      className="w-32"
                      disabled={preparationTime > 0}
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
                  
                  {currentQuestion.responseTime && (
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-2">Response Time</p>
                      <div className="text-2xl font-mono font-bold text-blue-600">
                        {formatTime(currentQuestion.responseTime)}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {currentSection === 'listening' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-4 p-6 bg-green-50 rounded-lg">
                    <Button
                      size="lg"
                      variant="default"
                      onClick={handlePlayToggle}
                      className="w-32 bg-green-600 hover:bg-green-700"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-5 h-5 mr-2" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5 mr-2" />
                          Play
                        </>
                      )}
                    </Button>
                    <Button variant="outline" size="lg">
                      <Volume2 className="w-5 h-5 mr-2" />
                      Volume
                    </Button>
                  </div>
                  <div className="bg-white p-4 rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Audio Progress</span>
                      <span className="text-sm font-medium">1:23 / 2:45</span>
                    </div>
                    <Progress value={50} className="h-2" />
                  </div>
                </div>
              )}

              {currentSection === 'writing' && (
                <div className="space-y-4">
                  <div className="border rounded-lg">
                    <div className="p-3 bg-gray-50 border-b flex items-center justify-between">
                      <span className="text-sm font-medium">Your Response</span>
                      <span className="text-sm text-muted-foreground">
                        {userResponse.split(' ').filter(w => w).length} / {currentQuestion.wordLimit?.split('-')[1] || '200'} words
                      </span>
                    </div>
                    <textarea
                      placeholder="Start typing your response here..."
                      className="w-full p-4 min-h-[300px] resize-none focus:outline-none"
                      value={userResponse}
                      onChange={(e) => setUserResponse(e.target.value)}
                    />
                  </div>
                </div>
              )}

              {currentSection === 'reading' && currentQuestion.options && (
                <div className="space-y-3">
                  <h4 className="font-medium">{currentQuestion.question}</h4>
                  <div className="space-y-2">
                    {currentQuestion.options.map((option, index) => (
                      <label key={index} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input 
                          type="radio" 
                          name="answer" 
                          value={option} 
                          className="w-4 h-4"
                          checked={selectedAnswer === option}
                          onChange={(e) => setSelectedAnswer(e.target.value)}
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Evaluation Results */}
              {currentEvaluation && (
                <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                      Your Score: Band {currentEvaluation.bandScore}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Overall Performance</span>
                      <Badge className="bg-blue-100 text-blue-700">
                        {currentEvaluation.overallScore}/10
                      </Badge>
                    </div>
                    
                    <div className="p-4 bg-white rounded-lg">
                      <h4 className="font-medium mb-2">Feedback</h4>
                      <p className="text-sm text-muted-foreground">{currentEvaluation.feedback}</p>
                    </div>

                    {currentEvaluation.strengths.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2 text-green-700">Strengths</h4>
                        <ul className="text-sm space-y-1">
                          {currentEvaluation.strengths.map((strength, index) => (
                            <li key={index} className="flex items-center">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {currentEvaluation.improvements.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2 text-orange-700">Areas for Improvement</h4>
                        <ul className="text-sm space-y-1">
                          {currentEvaluation.improvements.map((improvement, index) => (
                            <li key={index} className="flex items-center">
                              <Target className="w-4 h-4 text-orange-500 mr-2" />
                              {improvement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}>
                  Previous
                </Button>
                <div className="space-x-2">
                  {!currentEvaluation && (
                    <Button 
                      onClick={handleSubmitResponse}
                      disabled={isEvaluating || (currentSection === 'writing' && !userResponse.trim()) || 
                               (currentSection === 'reading' && !selectedAnswer)}
                    >
                      {isEvaluating ? "Evaluating..." : "Submit Answer"}
                    </Button>
                  )}
                  {currentEvaluation && (
                    <Button onClick={handleNextQuestion} className="bg-blue-600 hover:bg-blue-700">
                      <SkipForward className="w-4 h-4 mr-2" />
                      {currentQuestionIndex < sectionQuestions.length - 1 ? "Next Question" : "Next Section"}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Clue Card */}
          {showClueCard && (
            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
              <CardHeader>
                <CardTitle className="flex items-center text-orange-700">
                  <Lightbulb className="w-5 h-5 mr-2" />
                  Clue Card
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-orange-800">{getClueCardContent()}</p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full mt-3"
                  onClick={() => setShowClueCard(false)}
                >
                  Got it!
                </Button>
              </CardContent>
            </Card>
          )}

          {/* AI Assistant */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="w-5 h-5 mr-2 text-purple-500" />
                AI Coach
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-800">
                  💡 <strong>Live Tip:</strong> {
                    currentSection === 'speaking' ? "Speak clearly and at a natural pace. Don't worry about perfect grammar - focus on communication." :
                    currentSection === 'writing' ? "Plan your response before writing. Check word count and review before submitting." :
                    currentSection === 'reading' ? "Read the questions first, then scan the passage for key information." :
                    "Focus on keywords and context clues in the audio."
                  }
                </p>
              </div>
              <Button variant="outline" size="sm" className="w-full" onClick={handleGetClue}>
                <Star className="w-4 h-4 mr-2" />
                Get More Tips
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                Flag for Review
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                Take Break
              </Button>
              <Button variant="destructive" size="sm" className="w-full">
                End Test
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
