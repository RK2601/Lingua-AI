
export interface TestQuestion {
  id: number;
  text: string;
  type?: 'multiple-choice' | 'dropdown' | 'text' | 'audio' | 'image-choice';
  options?: string[];
  imageOptions?: string[];
  correct?: number;
  wordLimit?: string;
  audioUrl?: string;
  imageUrl?: string;
}

export interface TestStep {
  id: number;
  type: 'popup' | 'instructions' | 'video' | 'audio' | 'questions' | 'prep' | 'writing' | 'speaking' | 'reading';
  section: 'setup' | 'listening' | 'reading' | 'writing' | 'speaking';
  part?: number;
  title: string;
  content: string;
  duration?: number;
  questions?: TestQuestion[];
  audioUrl?: string;
  videoUrl?: string;
  imageUrl?: string;
  options?: string[];
  imageOptions?: string[];
  hasTimer?: boolean;
  timerDuration?: number;
  prepTime?: number;
  autoAdvance?: boolean;
  isAutoPlay?: boolean;
}
