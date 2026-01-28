
import React from 'react';
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertCircle } from "lucide-react";
import { EvaluationResult } from "../../services/aiEvaluator";

export interface ConversationMessage {
  speaker: 'user' | 'ai';
  text: string;
  timestamp: Date;
  evaluation?: EvaluationResult;
  isTranscribing?: boolean;
}

interface ConversationMessageProps {
  message: ConversationMessage;
}

const ConversationMessage = ({ message }: ConversationMessageProps) => {
  return (
    <div className="space-y-3">
      <div className={`flex ${message.speaker === 'user' ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-[85%] ${
          message.speaker === 'user' 
            ? message.isTranscribing 
              ? 'bg-gray-200 text-gray-600'
              : 'bg-gradient-to-r from-purple-500 to-purple-600 text-white'
            : 'bg-gray-100 text-gray-900 border border-gray-200'
        } rounded-2xl px-4 py-3 shadow-sm`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-opacity-20 border-white">
            <span className="text-xs opacity-70">
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            {message.speaker === 'user' && message.evaluation && !message.isTranscribing && (
              <Badge variant="secondary" className="text-xs bg-white bg-opacity-20 text-white border-white border-opacity-30">
                {message.evaluation.overallScore.toFixed(1)}/10
              </Badge>
            )}
          </div>
        </div>
      </div>
      
      {/* Show evaluation details for user messages */}
      {message.speaker === 'user' && message.evaluation && !message.isTranscribing && (
        <div className="flex justify-end">
          <div className="max-w-[85%] bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="text-xs text-blue-800 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(message.evaluation.criteria).map(([skill, score]) => {
                  if (skill === 'pronunciation' && score === 0) return null;
                  return (
                    <div key={skill} className="flex justify-between">
                      <span className="capitalize font-medium">{skill}:</span>
                      <span className="font-bold">{score.toFixed(1)}/10</span>
                    </div>
                  );
                })}
              </div>
              
              {message.evaluation.strengths.length > 0 && (
                <div>
                  <div className="flex items-center space-x-1 mb-1">
                    <CheckCircle className="w-3 h-3 text-green-600" />
                    <span className="font-medium text-green-700">Strengths:</span>
                  </div>
                  <p className="text-green-600 text-xs">{message.evaluation.strengths.join(', ')}</p>
                </div>
              )}
              
              {message.evaluation.improvements.length > 0 && (
                <div>
                  <div className="flex items-center space-x-1 mb-1">
                    <AlertCircle className="w-3 h-3 text-orange-600" />
                    <span className="font-medium text-orange-700">Areas to improve:</span>
                  </div>
                  <p className="text-orange-600 text-xs">{message.evaluation.improvements.join(', ')}</p>
                </div>
              )}
              
              <div className="p-2 bg-blue-100 rounded">
                <span className="font-medium text-blue-900">Feedback:</span>
                <p className="text-xs mt-1 text-blue-800">{message.evaluation.feedback}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConversationMessage;
