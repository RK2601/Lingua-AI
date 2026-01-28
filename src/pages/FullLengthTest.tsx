
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import TestProgressBar from "@/components/test/TestProgressBar";
import PopupStep from "@/components/test/PopupStep";
import InstructionsStep from "@/components/test/InstructionsStep";
import VideoStep from "@/components/test/VideoStep";
import AudioStep from "@/components/test/AudioStep";
import QuestionsStep from "@/components/test/QuestionsStep";
import ReadingStep from "@/components/test/ReadingStep";
import WritingStep from "@/components/test/WritingStep";
import SpeakingStep from "@/components/test/SpeakingStep";
import { useTestTimer } from "@/hooks/useTestTimer";
import { fullTestSteps, getTotalTestSteps } from "@/data/fullTestContent";
import { TestState } from "@/types/test";

const FullLengthTest = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  
  const [testState, setTestState] = useState<TestState>({
    currentStep: 0,
    timeRemaining: 0,
    prepTimeRemaining: 0,
    isPlaying: false,
    isRecording: false,
    currentAnswer: "",
    selectedOption: "",
    writingResponse: "",
    testProgress: 0,
    showPrepTimer: false,
    audioProgress: 0,
    selectedTask: "",
    userResponses: []
  });

  const currentStepData = fullTestSteps[testState.currentStep];
  const totalSteps = getTotalTestSteps();

  // Separate setters for timer values
  const setTimeRemaining = (value: number | ((prev: number) => number)) => {
    setTestState(prev => ({
      ...prev,
      timeRemaining: typeof value === 'function' ? value(prev.timeRemaining) : value
    }));
  };

  const setPrepTimeRemaining = (value: number | ((prev: number) => number)) => {
    setTestState(prev => ({
      ...prev,
      prepTimeRemaining: typeof value === 'function' ? value(prev.prepTimeRemaining) : value
    }));
  };

  const { startTimer: startMainTimer, stopTimer: stopMainTimer } = useTestTimer(
    testState.timeRemaining,
    setTimeRemaining,
    handleAutoAdvance
  );

  const { startTimer: startPrepTimer, stopTimer: stopPrepTimer } = useTestTimer(
    testState.prepTimeRemaining,
    setPrepTimeRemaining,
    () => {
      setTestState(prev => ({ ...prev, showPrepTimer: false }));
      if (currentStepData?.timerDuration) {
        startMainTimer(currentStepData.timerDuration);
      }
    }
  );

  useEffect(() => {
    if (currentStepData?.hasTimer && currentStepData?.timerDuration) {
      startMainTimer(currentStepData.timerDuration);
    }

    return () => {
      stopMainTimer();
      stopPrepTimer();
    };
  }, [testState.currentStep]);

  useEffect(() => {
    if (currentStepData?.isAutoPlay && currentStepData?.duration) {
      setTimeout(() => {
        handleAutoAdvance();
      }, currentStepData.duration * 1000);
    }
  }, [testState.currentStep]);

  function handleAutoAdvance() {
    if (testState.currentStep < totalSteps - 1) {
      setTestState(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1,
        testProgress: ((prev.currentStep + 1) / totalSteps) * 100
      }));
      resetStepState();
    } else {
      handleTestComplete();
    }
  }

  const resetStepState = () => {
    setTestState(prev => ({
      ...prev,
      currentAnswer: "",
      selectedOption: "",
      writingResponse: "",
      selectedTask: "",
      isPlaying: false,
      isRecording: false,
      showPrepTimer: false
    }));
    stopMainTimer();
    stopPrepTimer();
  };

  const handleNext = () => {
    if (currentStepData?.questions) {
      // Save user response
      const response = {
        stepId: currentStepData.id,
        section: currentStepData.section,
        answer: testState.currentAnswer || testState.selectedOption || testState.writingResponse,
        timeSpent: (currentStepData.timerDuration || 0) - testState.timeRemaining
      };
      setTestState(prev => ({
        ...prev,
        userResponses: [...prev.userResponses, response]
      }));
    }
    
    handleAutoAdvance();
  };

  const handleTaskSelection = (task: string) => {
    setTestState(prev => ({ ...prev, selectedTask: task }));
    setTimeout(() => {
      handleNext();
    }, 1000);
  };

  const handleStartPreparation = () => {
    setTestState(prev => ({ ...prev, showPrepTimer: true }));
    if (currentStepData?.prepTime) {
      startPrepTimer(currentStepData.prepTime);
    }
  };

  const handleRecordToggle = () => {
    setTestState(prev => ({ ...prev, isRecording: !prev.isRecording }));
  };

  const handleTestComplete = () => {
    navigate('/dashboard', { 
      state: { 
        testCompleted: true,
        testId,
        responses: testState.userResponses,
        totalSteps: totalSteps
      }
    });
  };

  const renderStepContent = () => {
    switch (currentStepData?.type) {
      case 'popup':
        return <PopupStep stepData={currentStepData} onNext={handleNext} />;

      case 'instructions':
        return <InstructionsStep stepData={currentStepData} onNext={handleNext} />;

      case 'video':
        return (
          <VideoStep 
            stepData={currentStepData} 
            onNext={handleNext} 
            onAutoAdvance={handleAutoAdvance}
          />
        );

      case 'audio':
        return <AudioStep stepData={currentStepData} onAutoAdvance={handleAutoAdvance} />;

      case 'questions':
        return (
          <QuestionsStep
            stepData={currentStepData}
            timeRemaining={testState.timeRemaining}
            testProgress={testState.testProgress}
            currentStep={testState.currentStep}
            totalSteps={totalSteps}
            selectedOption={testState.selectedOption}
            setSelectedOption={(value) => setTestState(prev => ({ ...prev, selectedOption: value }))}
            onNext={handleNext}
          />
        );

      case 'reading':
        return (
          <ReadingStep
            stepData={currentStepData}
            timeRemaining={testState.timeRemaining}
            onNext={handleNext}
          />
        );

      case 'writing':
        return (
          <WritingStep
            stepData={currentStepData}
            timeRemaining={testState.timeRemaining}
            selectedTask={testState.selectedTask}
            writingResponse={testState.writingResponse}
            setWritingResponse={(value) => setTestState(prev => ({ ...prev, writingResponse: value }))}
            onTaskSelection={handleTaskSelection}
            onNext={handleNext}
          />
        );

      case 'speaking':
        return (
          <SpeakingStep
            stepData={currentStepData}
            timeRemaining={testState.timeRemaining}
            prepTimeRemaining={testState.prepTimeRemaining}
            showPrepTimer={testState.showPrepTimer}
            isRecording={testState.isRecording}
            selectedOption={testState.selectedOption}
            setSelectedOption={(value) => setTestState(prev => ({ ...prev, selectedOption: value }))}
            onStartPreparation={handleStartPreparation}
            onRecordToggle={handleRecordToggle}
          />
        );

      default:
        return (
          <div className="text-center py-12">
            <AlertCircle className="w-16 h-16 mx-auto text-orange-500 mb-4" />
            <h2 className="text-2xl font-bold mb-4">Step Not Found</h2>
            <p className="text-muted-foreground mb-6">This test step is not implemented yet.</p>
            <Button onClick={handleNext}>Continue</Button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <TestProgressBar
        testId={testId}
        currentStepData={currentStepData}
        testProgress={testState.testProgress}
        currentStep={testState.currentStep}
        totalSteps={totalSteps}
      />
      
      <main className="container mx-auto px-4 py-8">
        {renderStepContent()}
      </main>
    </div>
  );
};

export default FullLengthTest;
