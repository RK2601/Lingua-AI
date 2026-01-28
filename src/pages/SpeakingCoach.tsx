import React, { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Brain, 
  Clock,
  Star,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";
import { AudioRecorderService, RecordingState } from "../services/audioRecorder";
import { AIEvaluator, EvaluationResult } from "../services/aiEvaluator";
import TopicSelector from "../components/speaking/TopicSelector";
import ConversationArea from "../components/speaking/ConversationArea";
import PerformancePanel from "../components/speaking/PerformancePanel";
import { ConversationMessage } from "../components/speaking/ConversationMessage";
import { celpipTasks, CELPIPTask } from "../data/celpipTasks";
import { useTestTimer } from "../hooks/useTestTimer";

const SpeakingCoach = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTask, setCurrentTask] = useState<CELPIPTask | null>(null);
  const [sessionTime, setSessionTime] = useState(0);
  const [conversation, setConversation] = useState<ConversationMessage[]>([]);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [recordingState, setRecordingState] = useState<RecordingState>({
    isRecording: false,
    isPaused: false,
    duration: 0,
    audioBlob: null,
    audioUrl: null
  });
  
  // Timer states with better control
  const [isPrepping, setIsPrepping] = useState(false);
  const [prepTime, setPrepTime] = useState(0);
  const [responseTime, setResponseTime] = useState(0);
  const [canRecord, setCanRecord] = useState(false);
  const [taskPhase, setTaskPhase] = useState<'idle' | 'prep' | 'response' | 'finished'>('idle');

  const audioRecorderRef = useRef<AudioRecorderService | null>(null);

  // Timer hooks with improved callbacks
  const { startTimer: startPrepTimer, stopTimer: stopPrepTimer } = useTestTimer(
    prepTime,
    setPrepTime,
    () => {
      console.log('Prep time finished, enabling recording');
      setIsPrepping(false);
      setCanRecord(true);
      setTaskPhase('response');
      const responseTimeValue = currentTask?.responseTime || 60;
      setResponseTime(responseTimeValue);
      startResponseTimer(responseTimeValue);
    }
  );

  const { startTimer: startResponseTimer, stopTimer: stopResponseTimer } = useTestTimer(
    responseTime,
    setResponseTime,
    () => {
      console.log('Response time finished');
      if (isRecording) {
        stopRecording();
      }
      setCanRecord(false);
      setTaskPhase('finished');
    }
  );

  // Initialize audio recorder
  useEffect(() => {
    console.log('Initializing audio recorder...');
    audioRecorderRef.current = new AudioRecorderService({
      onStateChange: (state) => {
        console.log('Recording state changed:', state);
        setRecordingState(state);
        setIsRecording(state.isRecording && !state.isPaused);
      },
      onError: (error) => {
        console.error('Recording error:', error);
      },
      onDataAvailable: (audioBlob) => {
        console.log('Audio data received, processing...');
        handleAudioData(audioBlob);
      }
    });

    return () => {
      audioRecorderRef.current?.cleanup();
    };
  }, []);

  // Session timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (conversation.length > 0 && taskPhase !== 'idle') {
      interval = setInterval(() => {
        setSessionTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [conversation.length, taskPhase]);

  const startRecording = async () => {
    if (!canRecord || taskPhase !== 'response') {
      console.log('Cannot record yet, current phase:', taskPhase);
      return;
    }
    
    console.log('Starting recording...');
    const success = await audioRecorderRef.current?.startRecording();
    if (success) {
      console.log('Recording started successfully');
    } else {
      console.error('Failed to start recording');
    }
  };

  const stopRecording = () => {
    console.log('Stopping recording...');
    audioRecorderRef.current?.stopRecording();
  };

  const handleAudioData = async (audioBlob: Blob) => {
    console.log('Processing audio data...', audioBlob.size, 'bytes');
    
    // Add transcribing message
    const transcribingMessage: ConversationMessage = {
      speaker: 'user',
      text: 'Transcribing your speech...',
      timestamp: new Date(),
      isTranscribing: true
    };
    
    setConversation(prev => {
      console.log('Adding transcribing message');
      return [...prev, transcribingMessage];
    });

    try {
      // Get transcription
      const transcription = await audioRecorderRef.current?.transcribeAudio(audioBlob) || '';
      console.log('Transcription completed:', transcription);
      
      if (transcription && transcription.trim().length > 0 && !transcription.includes('Could not')) {
        console.log('Getting AI evaluation...');
        
        // Get evaluation
        const evaluation = await AIEvaluator.evaluateSpeaking(
          transcription, 
          currentTask?.type.toLowerCase() || 'general',
          currentTask?.instructions || currentTask?.description
        );
        console.log('Evaluation completed:', evaluation);
        
        // Update conversation with real message
        const userMessage: ConversationMessage = {
          speaker: 'user',
          text: transcription,
          timestamp: new Date(),
          evaluation: evaluation
        };

        setConversation(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = userMessage;
          console.log('Updated conversation with user message and evaluation');
          return updated;
        });

        // Generate AI response after a short delay
        setTimeout(() => {
          generateAiResponse(transcription, evaluation);
        }, 1500);
      } else {
        console.log('No valid transcription, removing transcribing message');
        setConversation(prev => prev.slice(0, -1));
      }

    } catch (error) {
      console.error('Error processing audio:', error);
      setConversation(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          speaker: 'user',
          text: 'Could not process speech. Please try again.',
          timestamp: new Date()
        };
        return updated;
      });
    }
  };

  const generateAiResponse = async (userInput: string, evaluation: EvaluationResult) => {
    console.log('Generating AI response...');
    setIsAiSpeaking(true);
    
    let aiResponse = '';
    
    if (evaluation.overallScore >= 10) {
      aiResponse = "Outstanding response! Your fluency and task fulfillment were excellent. Your CELPIP band score reflects superior English proficiency.";
    } else if (evaluation.overallScore >= 8) {
      aiResponse = "Very good response! You demonstrated strong English skills. Consider expanding your vocabulary range for even higher scores.";
    } else if (evaluation.overallScore >= 6) {
      aiResponse = "Good effort! Your response addressed the task well. Focus on improving fluency and grammatical accuracy for better scores.";
    } else {
      aiResponse = "Thank you for your response. Work on organizing your ideas clearly and expanding your answers to fully address the task requirements.";
    }
    
    // Add some specific feedback based on the evaluation
    if (evaluation.improvements.length > 0) {
      aiResponse += ` Specifically, try to work on: ${evaluation.improvements.slice(0, 2).join(' and ')}.`;
    }
    
    setTimeout(() => {
      const aiMessage: ConversationMessage = {
        speaker: 'ai',
        text: aiResponse,
        timestamp: new Date()
      };
      
      setConversation(prev => {
        console.log('Adding AI response to conversation');
        return [...prev, aiMessage];
      });
      setIsAiSpeaking(false);
      
      // Speak the response
      speakText(aiResponse);
    }, 2000);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      
      speechSynthesis.speak(utterance);
    }
  };

  const selectTask = (task: CELPIPTask) => {
    console.log('Task selected:', task);
    
    // Reset all states
    setCurrentTask(task);
    setConversation([]);
    setSessionTime(0);
    setIsPrepping(false);
    setCanRecord(false);
    setTaskPhase('idle');
    
    // Stop any existing timers
    stopPrepTimer();
    stopResponseTimer();
    
    const introMessage: ConversationMessage = {
      speaker: 'ai',
      text: `${task.title}: ${task.instructions}`,
      timestamp: new Date()
    };
    setConversation([introMessage]);
    speakText(introMessage.text);
    
    // Start preparation phase after a brief delay
    setTimeout(() => {
      console.log('Starting preparation phase');
      setIsPrepping(true);
      setTaskPhase('prep');
      setPrepTime(task.prepTime);
      startPrepTimer(task.prepTime);
    }, 1000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getAverageScore = () => {
    const userMessages = conversation.filter(msg => msg.speaker === 'user' && msg.evaluation);
    if (userMessages.length === 0) return 0;
    
    const totalScore = userMessages.reduce((sum, msg) => {
      return sum + msg.evaluation!.overallScore;
    }, 0);
    
    return Math.round((totalScore / userMessages.length) * 10) / 10;
  };

  const handleChangeTopic = () => {
    console.log('Changing topic');
    setCurrentTask(null);
    setConversation([]);
    setSessionTime(0);
    setIsPrepping(false);
    setCanRecord(false);
    setTaskPhase('idle');
    stopPrepTimer();
    stopResponseTimer();
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Link>
              </Button>
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg p-2">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">CELPIP Speaking Practice</h1>
                  <p className="text-sm text-muted-foreground">AI-powered with exact CELPIP timing</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {isPrepping && (
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>Prep: {formatTime(prepTime)}</span>
                </Badge>
              )}
              {canRecord && (
                <Badge variant="default" className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>Response: {formatTime(responseTime)}</span>
                </Badge>
              )}
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-mono">{formatTime(sessionTime)}</span>
              </div>
              {conversation.length > 0 && getAverageScore() > 0 && (
                <Badge variant="secondary" className="flex items-center space-x-1">
                  <Star className="w-3 h-3" />
                  <span>Score: {getAverageScore()}/12</span>
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>


      <div className="container mx-auto px-4 py-8">
        {!currentTask ? (
          <TopicSelector topics={celpipTasks} onSelectTopic={selectTask} />
        ) : (
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ConversationArea
                  conversation={conversation}
                  currentTopicType={currentTask.type}
                  isAiSpeaking={isAiSpeaking}
                  isRecording={isRecording}
                  isPlaying={isPlaying}
                  recordingState={recordingState}
                  onStartRecording={startRecording}
                  onStopRecording={stopRecording}
                  formatTime={formatTime}
                  canRecord={canRecord}
                  isPrepping={isPrepping}
                />
              </div>

              <PerformancePanel
                conversation={conversation}
                sessionTime={sessionTime}
                formatTime={formatTime}
                onChangeTopic={handleChangeTopic}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpeakingCoach;
