
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, Headphones } from "lucide-react";
import { TestStep } from "@/types/test";
import { formatTime } from "@/hooks/useTestTimer";
import AudioPlayer from "./AudioPlayer";

interface QuestionsStepProps {
  stepData: TestStep;
  timeRemaining: number;
  testProgress: number;
  currentStep: number;
  totalSteps: number;
  selectedOption: string;
  setSelectedOption: (value: string) => void;
  onNext: () => void;
}

const QuestionsStep = ({ 
  stepData, 
  timeRemaining, 
  testProgress, 
  currentStep, 
  totalSteps,
  selectedOption,
  setSelectedOption,
  onNext 
}: QuestionsStepProps) => {
  const isListeningQuestion = stepData.section === 'listening' && stepData.audioUrl;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-gray-100 p-4 rounded-t-lg flex justify-between items-center">
        <h1 className="text-lg font-medium text-gray-700">{stepData.title}</h1>
        {timeRemaining > 0 && (
          <div className="flex items-center space-x-2 text-red-600">
            <span className="text-sm">Time remaining:</span>
            <span className="font-semibold text-base md:text-sm">
              {formatTime(timeRemaining)}
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white border border-gray-200">
        {/* Left side - Audio section */}
        <div className="border-r border-gray-200 p-6">
          <div className="mb-6">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                <Headphones className="w-4 h-4" />
              </div>
              <span className="text-gray-700 font-medium">Audio Segment 1</span>
            </div>
            <p className="text-gray-600 mb-6">Listen to the first part of the conversation.</p>
          </div>

          {isListeningQuestion && (
            <AudioPlayer 
              audioUrl={stepData.audioUrl} 
              autoPlay={true}
            />
          )}
        </div>

        {/* Right side - Questions */}
        <div className="p-6">
          <div className="space-y-6">
            {stepData.questions?.map((question, index) => (
              <div key={question.id} className="space-y-4">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                    i
                  </div>
                  <h3 className="text-gray-700 font-medium">{question.text}</h3>
                </div>
                
                {question.imageOptions ? (
                  <div className="grid grid-cols-2 gap-4">
                    {question.options?.map((option: string, optIndex: number) => (
                      <label key={optIndex} className="cursor-pointer">
                        <div className={`border-2 rounded-lg p-4 transition-colors ${
                          selectedOption === option ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <div className="space-y-2">
                            <img 
                              src={question.imageOptions[optIndex]} 
                              alt={option}
                              className="w-full h-32 object-cover rounded"
                            />
                            <div className="flex items-center space-x-2">
                              <input
                                type="radio"
                                name={`question-${question.id}`}
                                value={option}
                                checked={selectedOption === option}
                                onChange={(e) => setSelectedOption(e.target.value)}
                                className="w-4 h-4"
                              />
                              <span className="text-sm">{option}</span>
                            </div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                ) : question.type === 'dropdown' ? (
                  <Select value={selectedOption} onValueChange={setSelectedOption}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an answer" />
                    </SelectTrigger>
                    <SelectContent>
                      {question.options?.map((option: string, optIndex: number) => (
                        <SelectItem key={optIndex} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="space-y-3">
                    {question.options?.map((option: string, optIndex: number) => (
                      <label key={optIndex} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="radio"
                          name={`question-${question.id}`}
                          value={option}
                          checked={selectedOption === option}
                          onChange={(e) => setSelectedOption(e.target.value)}
                          className="w-5 h-5"
                        />
                        <span className="text-gray-700">{option}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <div className="flex justify-end pt-4">
              <Button onClick={onNext} disabled={!selectedOption} className="px-8">
                Next Question
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionsStep;
