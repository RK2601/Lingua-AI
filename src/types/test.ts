
export * from '../data/types';

export interface TestState {
  currentStep: number;
  timeRemaining: number;
  prepTimeRemaining: number;
  isPlaying: boolean;
  isRecording: boolean;
  currentAnswer: string;
  selectedOption: string;
  writingResponse: string;
  testProgress: number;
  showPrepTimer: boolean;
  audioProgress: number;
  selectedTask: string;
  userResponses: any[];
}
