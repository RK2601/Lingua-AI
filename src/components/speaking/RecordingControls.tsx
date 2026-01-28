
import React from 'react';
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Volume2, Clock } from "lucide-react";
import { RecordingState } from "../../services/audioRecorder";

interface RecordingControlsProps {
  isRecording: boolean;
  isPlaying: boolean;
  recordingState: RecordingState;
  onStartRecording: () => void;
  onStopRecording: () => void;
  formatTime: (seconds: number) => string;
  canRecord?: boolean;
  isPrepping?: boolean;
}

const RecordingControls = ({ 
  isRecording, 
  isPlaying, 
  recordingState, 
  onStartRecording, 
  onStopRecording, 
  formatTime,
  canRecord = false,
  isPrepping = false
}: RecordingControlsProps) => {
  return (
    <div className="border-t bg-white px-6 py-4">
      <div className="flex items-center justify-center space-x-4">
        {isPrepping ? (
          <Button
            size="lg"
            variant="outline"
            disabled
            className="flex items-center space-x-2 px-6 py-3"
          >
            <Clock className="w-5 h-5" />
            <span>Preparation Time</span>
          </Button>
        ) : (
          <Button
            size="lg"
            variant={isRecording ? "destructive" : "default"}
            onClick={isRecording ? onStopRecording : onStartRecording}
            className="flex items-center space-x-2 px-6 py-3"
            disabled={!canRecord}
          >
            {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            <span>{isRecording ? 'Stop Speaking' : canRecord ? 'Start Speaking' : 'Wait for Instructions'}</span>
          </Button>
        )}
        
        {isPlaying && (
          <Button variant="outline" size="lg" className="flex items-center space-x-2">
            <Volume2 className="w-5 h-5" />
            <span>AI Speaking...</span>
          </Button>
        )}
      </div>
      
      {isRecording && (
        <div className="mt-4 text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <p className="text-sm text-red-600 font-medium">Recording: {formatTime(recordingState.duration)}</p>
          </div>
        </div>
      )}

      {isPrepping && (
        <div className="mt-4 text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <p className="text-sm text-blue-600 font-medium">Use this time to organize your thoughts</p>
          </div>
        </div>
      )}

      {!canRecord && !isPrepping && !isRecording && (
        <div className="mt-4 text-center">
          <p className="text-sm text-muted-foreground">Select a task to begin practice</p>
        </div>
      )}
    </div>
  );
};

export default RecordingControls;
