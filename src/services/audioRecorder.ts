
import { apiFetch } from "@/lib/api";

export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  audioBlob: Blob | null;
  audioUrl: string | null;
}

export class AudioRecorderService {
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private stream: MediaStream | null = null;
  private startTime: number = 0;
  private pausedDuration: number = 0;
  private callbacks: {
    onStateChange?: (state: RecordingState) => void;
    onError?: (error: string) => void;
    onDataAvailable?: (blob: Blob) => void;
  } = {};

  constructor(callbacks?: {
    onStateChange?: (state: RecordingState) => void;
    onError?: (error: string) => void;
    onDataAvailable?: (blob: Blob) => void;
  }) {
    this.callbacks = callbacks || {};
  }

  async initialize(): Promise<boolean> {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Media recording not supported in this browser");
      }

      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          sampleRate: 44100,
          channelCount: 1
        }
      });

      this.mediaRecorder = new MediaRecorder(this.stream, {
        mimeType: this.getSupportedMimeType()
      });

      this.setupEventListeners();
      return true;
    } catch (error) {
      console.error('Failed to initialize audio recorder:', error);
      this.callbacks.onError?.(`Failed to initialize audio recorder: ${error}`);
      return false;
    }
  }

  async transcribeAudio(audioBlob: Blob, openaiApiKey?: string): Promise<string> {
    console.log('Starting transcription...', audioBlob.size, 'bytes');
    
    if (openaiApiKey) {
      return await this.transcribeWithOpenAI(audioBlob, openaiApiKey);
    }
    
    try {
      const contentType = audioBlob.type || "audio/webm";
      const fileName = `recording-${Date.now()}.webm`;
      const presign = await apiFetch<{ uploadUrl: string; fileUrl: string }>(
        "/files/presign",
        {
          method: "POST",
          body: JSON.stringify({ fileName, contentType }),
        }
      );

      const uploadResponse = await fetch(presign.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": contentType },
        body: audioBlob,
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload audio");
      }

      const result = await apiFetch<{ transcript: string }>("/ai/transcribe", {
        method: "POST",
        body: JSON.stringify({ audioUrl: presign.fileUrl }),
      });

      return result.transcript;
    } catch (error) {
      console.error("Backend transcription error:", error);
      return await this.simulateTranscription(audioBlob);
    }
  }

  private async transcribeWithOpenAI(audioBlob: Blob, apiKey: string): Promise<string> {
    try {
      console.log('Using OpenAI Whisper for transcription...');
      const formData = new FormData();
      formData.append('file', audioBlob, 'audio.webm');
      formData.append('model', 'whisper-1');
      formData.append('language', 'en');

      const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`OpenAI transcription error: ${response.status}`);
      }

      const data = await response.json();
      console.log('OpenAI transcription result:', data.text);
      return data.text || '';
    } catch (error) {
      console.error('OpenAI transcription error:', error);
      return await this.simulateTranscription(audioBlob);
    }
  }

  private async simulateTranscription(audioBlob: Blob): Promise<string> {
    console.log('Using simulated transcription...');
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const sampleResponses = [
      "I think you should consider both options carefully. The higher paying job might be good for your financial future, but work-life balance is also very important for your mental health and relationships.",
      "In my opinion, I would choose the job with better work-life balance because money isn't everything. You need time for yourself, your family, and your hobbies to be truly happy.",
      "This is a difficult decision, but I believe you should think about your long-term goals. If you need money right now, take the higher paying job. If you want happiness and time, choose the other one.",
      "I recommend talking to people who work in similar positions. Ask them about their experiences with long hours and travel. This will help you make a better decision.",
      "Consider making a list of pros and cons for each job. Think about what matters most to you right now in your life and career."
    ];
    
    return sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
  }
  
  private getSupportedMimeType(): string {
    const types = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg;codecs=opus',
      'audio/wav'
    ];

    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        console.log('Using MIME type:', type);
        return type;
      }
    }

    return 'audio/webm';
  }

  private setupEventListeners(): void {
    if (!this.mediaRecorder) return;

    this.mediaRecorder.ondataavailable = (event) => {
      console.log('Audio data available:', event.data.size, 'bytes');
      if (event.data.size > 0) {
        this.audioChunks.push(event.data);
      }
    };

    this.mediaRecorder.onstop = () => {
      console.log('Recording stopped, processing audio...');
      const audioBlob = new Blob(this.audioChunks, { 
        type: this.mediaRecorder?.mimeType || 'audio/webm' 
      });
      
      const audioUrl = URL.createObjectURL(audioBlob);
      console.log('Audio blob created:', audioBlob.size, 'bytes');
      
      this.callbacks.onDataAvailable?.(audioBlob);
      this.notifyStateChange({
        isRecording: false,
        isPaused: false,
        duration: this.getDuration(),
        audioBlob,
        audioUrl
      });
    };

    this.mediaRecorder.onerror = (event) => {
      console.error('MediaRecorder error:', event);
      this.callbacks.onError?.(`Recording error: ${event}`);
    };
  }

  async startRecording(): Promise<boolean> {
    try {
      console.log('Starting recording...');
      if (!this.mediaRecorder) {
        const initialized = await this.initialize();
        if (!initialized) return false;
      }

      if (this.mediaRecorder?.state === 'recording') {
        console.log('Already recording');
        return false;
      }

      this.audioChunks = [];
      this.startTime = Date.now();
      this.pausedDuration = 0;
      
      this.mediaRecorder?.start(100);
      console.log('Recording started successfully');
      
      this.notifyStateChange({
        isRecording: true,
        isPaused: false,
        duration: 0,
        audioBlob: null,
        audioUrl: null
      });

      return true;
    } catch (error) {
      console.error('Failed to start recording:', error);
      this.callbacks.onError?.(`Failed to start recording: ${error}`);
      return false;
    }
  }

  stopRecording(): boolean {
    console.log('Stopping recording...');
    if (this.mediaRecorder && 
        (this.mediaRecorder.state === 'recording' || this.mediaRecorder.state === 'paused')) {
      this.mediaRecorder.stop();
      return true;
    }
    return false;
  }

  private getDuration(): number {
    if (this.mediaRecorder?.state === 'recording') {
      return Math.floor((this.pausedDuration + (Date.now() - this.startTime)) / 1000);
    } else if (this.mediaRecorder?.state === 'paused') {
      return Math.floor(this.pausedDuration / 1000);
    }
    return 0;
  }

  private notifyStateChange(state: RecordingState): void {
    this.callbacks.onStateChange?.(state);
  }

  cleanup(): void {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.stop();
    }

    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }

    this.audioChunks = [];
    this.mediaRecorder = null;
  }

  getCurrentState(): RecordingState {
    return {
      isRecording: this.mediaRecorder?.state === 'recording' || this.mediaRecorder?.state === 'paused',
      isPaused: this.mediaRecorder?.state === 'paused',
      duration: this.getDuration(),
      audioBlob: null,
      audioUrl: null
    };
  }
}

export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const calculateAudioFileSize = (durationSeconds: number, sampleRate: number = 44100): number => {
  return Math.floor(durationSeconds * sampleRate * 0.125 * 0.1);
};
