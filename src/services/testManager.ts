
export interface TestSession {
  id: string;
  testId: string;
  userId: string;
  startTime: Date;
  currentStep: number;
  responses: TestResponse[];
  timeSpent: number;
  status: 'in-progress' | 'completed' | 'abandoned';
}

export interface TestResponse {
  stepId: number;
  section: string;
  part?: number;
  questionId?: number;
  answer: string | string[];
  timeSpent: number;
  timestamp: Date;
  isCorrect?: boolean;
  audioBlob?: Blob;
  wordCount?: number;
}

export interface TestResult {
  sessionId: string;
  testId: string;
  overallScore: number;
  sectionScores: {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
  };
  detailedResults: {
    section: string;
    part: number;
    score: number;
    maxScore: number;
    timeSpent: number;
    feedback: string;
  }[];
  totalTimeSpent: number;
  completionDate: Date;
}

class TestManagerService {
  private currentSession: TestSession | null = null;
  private sessionStorage = 'celpip_test_session';

  startNewTest(testId: string, userId: string): TestSession {
    const session: TestSession = {
      id: `session_${Date.now()}`,
      testId,
      userId,
      startTime: new Date(),
      currentStep: 0,
      responses: [],
      timeSpent: 0,
      status: 'in-progress'
    };

    this.currentSession = session;
    this.saveSession();
    return session;
  }

  resumeTest(): TestSession | null {
    const savedSession = localStorage.getItem(this.sessionStorage);
    if (savedSession) {
      this.currentSession = JSON.parse(savedSession);
      return this.currentSession;
    }
    return null;
  }

  saveResponse(response: TestResponse): void {
    if (!this.currentSession) return;

    this.currentSession.responses.push(response);
    this.currentSession.timeSpent += response.timeSpent;
    this.saveSession();
  }

  moveToNextStep(): void {
    if (!this.currentSession) return;

    this.currentSession.currentStep += 1;
    this.saveSession();
  }

  moveToStep(stepNumber: number): void {
    if (!this.currentSession) return;

    this.currentSession.currentStep = stepNumber;
    this.saveSession();
  }

  getCurrentStep(): number {
    return this.currentSession?.currentStep || 0;
  }

  completeTest(): TestResult | null {
    if (!this.currentSession) return null;

    this.currentSession.status = 'completed';
    
    const result: TestResult = {
      sessionId: this.currentSession.id,
      testId: this.currentSession.testId,
      overallScore: this.calculateOverallScore(),
      sectionScores: this.calculateSectionScores(),
      detailedResults: this.generateDetailedResults(),
      totalTimeSpent: this.currentSession.timeSpent,
      completionDate: new Date()
    };

    this.clearSession();
    return result;
  }

  abandonTest(): void {
    if (this.currentSession) {
      this.currentSession.status = 'abandoned';
      this.saveSession();
    }
  }

  private calculateOverallScore(): number {
    if (!this.currentSession) return 0;

    const sectionScores = this.calculateSectionScores();
    const totalScore = (sectionScores.listening + sectionScores.reading + 
                      sectionScores.writing + sectionScores.speaking) / 4;
    
    return Math.round(totalScore * 10) / 10;
  }

  private calculateSectionScores(): {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
  } {
    if (!this.currentSession) {
      return { listening: 0, reading: 0, writing: 0, speaking: 0 };
    }

    const responses = this.currentSession.responses;
    
    // Listening Score (based on correct answers)
    const listeningResponses = responses.filter(r => r.section === 'listening');
    const listeningCorrect = listeningResponses.filter(r => r.isCorrect).length;
    const listeningScore = listeningResponses.length > 0 ? 
      (listeningCorrect / listeningResponses.length) * 12 : 0;

    // Reading Score (based on correct answers)
    const readingResponses = responses.filter(r => r.section === 'reading');
    const readingCorrect = readingResponses.filter(r => r.isCorrect).length;
    const readingScore = readingResponses.length > 0 ? 
      (readingCorrect / readingResponses.length) * 12 : 0;

    // Writing Score (based on AI evaluation - simplified for demo)
    const writingResponses = responses.filter(r => r.section === 'writing');
    const writingScore = writingResponses.length > 0 ? 
      this.evaluateWritingResponse(writingResponses) : 0;

    // Speaking Score (based on AI evaluation - simplified for demo)
    const speakingResponses = responses.filter(r => r.section === 'speaking');
    const speakingScore = speakingResponses.length > 0 ? 
      this.evaluateSpeakingResponse(speakingResponses) : 0;

    return {
      listening: Math.round(listeningScore * 10) / 10,
      reading: Math.round(readingScore * 10) / 10,
      writing: Math.round(writingScore * 10) / 10,
      speaking: Math.round(speakingScore * 10) / 10
    };
  }

  private evaluateWritingResponse(responses: TestResponse[]): number {
    // Simplified writing evaluation
    let totalScore = 0;
    let taskCount = 0;

    responses.forEach(response => {
      if (typeof response.answer === 'string') {
        const wordCount = response.answer.split(' ').filter(w => w.length > 0).length;
        let score = 6; // Base score

        // Word count evaluation
        if (wordCount >= 150 && wordCount <= 200) {
          score += 2; // Good word count
        } else if (wordCount >= 120 && wordCount < 250) {
          score += 1; // Acceptable word count
        }

        // Basic content evaluation (simplified)
        if (response.answer.includes('.') && response.answer.includes(',')) {
          score += 1; // Basic punctuation
        }

        if (response.answer.length > 500) {
          score += 1; // Sufficient content
        }

        totalScore += Math.min(score, 12);
        taskCount++;
      }
    });

    return taskCount > 0 ? totalScore / taskCount : 0;
  }

  private evaluateSpeakingResponse(responses: TestResponse[]): number {
    // Simplified speaking evaluation
    let totalScore = 0;
    let taskCount = 0;

    responses.forEach(response => {
      // For demo purposes, generate a score between 6-11
      const baseScore = 6;
      const variabilityScore = Math.floor(Math.random() * 5); // 0-4 additional points
      const timeBonus = response.timeSpent > 30 ? 1 : 0; // Bonus for adequate speaking time
      
      totalScore += Math.min(baseScore + variabilityScore + timeBonus, 12);
      taskCount++;
    });

    return taskCount > 0 ? totalScore / taskCount : 0;
  }

  private generateDetailedResults(): {
    section: string;
    part: number;
    score: number;
    maxScore: number;
    timeSpent: number;
    feedback: string;
  }[] {
    if (!this.currentSession) return [];

    const results: any[] = [];
    const responses = this.currentSession.responses;

    // Group responses by section and part
    const groupedResponses = responses.reduce((acc, response) => {
      const key = `${response.section}-${response.part || 0}`;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(response);
      return acc;
    }, {} as { [key: string]: TestResponse[] });

    Object.entries(groupedResponses).forEach(([key, sectionResponses]) => {
      const [section, partStr] = key.split('-');
      const part = parseInt(partStr) || 1;
      
      let score = 0;
      let maxScore = 12;
      let timeSpent = sectionResponses.reduce((total, r) => total + r.timeSpent, 0);
      let feedback = '';

      if (section === 'listening' || section === 'reading') {
        const correctAnswers = sectionResponses.filter(r => r.isCorrect).length;
        score = (correctAnswers / sectionResponses.length) * 12;
        feedback = `You answered ${correctAnswers} out of ${sectionResponses.length} questions correctly.`;
      } else if (section === 'writing') {
        score = this.evaluateWritingResponse(sectionResponses);
        feedback = `Your writing demonstrates ${score >= 9 ? 'strong' : score >= 7 ? 'good' : 'developing'} language skills.`;
      } else if (section === 'speaking') {
        score = this.evaluateSpeakingResponse(sectionResponses);
        feedback = `Your speaking shows ${score >= 9 ? 'excellent' : score >= 7 ? 'good' : 'satisfactory'} fluency and pronunciation.`;
      }

      results.push({
        section,
        part,
        score: Math.round(score * 10) / 10,
        maxScore,
        timeSpent,
        feedback
      });
    });

    return results;
  }

  private saveSession(): void {
    if (this.currentSession) {
      localStorage.setItem(this.sessionStorage, JSON.stringify(this.currentSession));
    }
  }

  private clearSession(): void {
    localStorage.removeItem(this.sessionStorage);
    this.currentSession = null;
  }

  getCurrentSession(): TestSession | null {
    return this.currentSession;
  }

  getTestProgress(): number {
    if (!this.currentSession) return 0;
    
    const totalSteps = 68; // Total number of test steps
    return (this.currentSession.currentStep / totalSteps) * 100;
  }

  isTestInProgress(): boolean {
    return this.currentSession?.status === 'in-progress';
  }

  getTimeSpent(): number {
    return this.currentSession?.timeSpent || 0;
  }

  getSectionProgress(section: string): {
    completed: number;
    total: number;
    percentage: number;
  } {
    if (!this.currentSession) {
      return { completed: 0, total: 0, percentage: 0 };
    }

    const sectionResponses = this.currentSession.responses.filter(r => r.section === section);
    
    // Estimate total questions per section
    const totalQuestions = {
      listening: 32, // 6 parts with varying questions
      reading: 38,   // 4 parts with varying questions
      writing: 2,    // 2 tasks
      speaking: 8    // 8 tasks
    };

    const total = totalQuestions[section as keyof typeof totalQuestions] || 0;
    const completed = sectionResponses.length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    return { completed, total, percentage };
  }
}

export const testManager = new TestManagerService();
