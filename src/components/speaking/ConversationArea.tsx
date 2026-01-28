
import React, { useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare } from "lucide-react";
import ConversationMessage, { ConversationMessage as ConversationMessageType } from "./ConversationMessage";
import RecordingControls from "./RecordingControls";
import { RecordingState } from "../../services/audioRecorder";

interface ConversationAreaProps {
  conversation: ConversationMessageType[];
  currentTopicType: string;
  isAiSpeaking: boolean;
  isRecording: boolean;
  isPlaying: boolean;
  recordingState: RecordingState;
  onStartRecording: () => void;
  onStopRecording: () => void;
  formatTime: (seconds: number) => string;
  canRecord?: boolean;
  isPrepping?: boolean;
}

const ConversationArea = ({ 
  conversation, 
  currentTopicType, 
  isAiSpeaking, 
  isRecording, 
  isPlaying, 
  recordingState, 
  onStartRecording, 
  onStopRecording, 
  formatTime,
  canRecord = false,
  isPrepping = false
}: ConversationAreaProps) => {
  const conversationEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation]);

  return (
    <Card className="h-[700px] flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5" />
            <span>CELPIP Speaking Practice</span>
          </CardTitle>
          <Badge variant="outline">{currentTopicType}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        <div className="flex-1 overflow-y-auto px-6 pb-4 space-y-4">
          {conversation.map((message, index) => (
            <ConversationMessage key={index} message={message} />
          ))}
          
          {isAiSpeaking && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                  <span className="text-sm">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={conversationEndRef} />
        </div>
        
        <RecordingControls
          isRecording={isRecording}
          isPlaying={isPlaying}
          recordingState={recordingState}
          onStartRecording={onStartRecording}
          onStopRecording={onStopRecording}
          formatTime={formatTime}
          canRecord={canRecord}
          isPrepping={isPrepping}
        />
      </CardContent>
    </Card>
  );
};

export default ConversationArea;
