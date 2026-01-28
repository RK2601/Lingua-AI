
export interface UserProgress {
  userId: string;
  overallBandScore: number;
  skillScores: {
    speaking: number;
    writing: number;
    reading: number;
    listening: number;
  };
  completedTests: number;
  totalStudyTime: number; // in minutes
  currentStreak: number;
  longestStreak: number;
  achievements: Achievement[];
  weeklyGoals: WeeklyGoal[];
  strengths: string[];
  improvements: string[];
  lastActivity: Date;
  joinDate: Date;
  targetBandScore: number;
  studyPlan: StudyPlan;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedDate?: Date;
  progress: number;
  maxProgress: number;
  category: 'speaking' | 'writing' | 'reading' | 'listening' | 'general';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface WeeklyGoal {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  completed: boolean;
  dueDate: Date;
  category: string;
  points: number;
}

export interface StudyPlan {
  currentLevel: string;
  targetLevel: string;
  estimatedTimeToTarget: number; // in weeks
  recommendedActivities: StudyActivity[];
  focusAreas: string[];
  nextMilestone: string;
}

export interface StudyActivity {
  type: 'speaking' | 'writing' | 'reading' | 'listening';
  title: string;
  description: string;
  estimatedTime: number; // in minutes
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  priority: number;
}

export interface TestResult {
  testId: string;
  date: Date;
  section: string;
  score: number;
  bandScore: number;
  timeSpent: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

export class ProgressTracker {
  private static readonly ACHIEVEMENTS: Achievement[] = [
    {
      id: 'first_test',
      title: 'First Steps',
      description: 'Complete your first practice test',
      icon: '🎯',
      progress: 0,
      maxProgress: 1,
      category: 'general',
      rarity: 'common'
    },
    {
      id: 'speaking_streak_7',
      title: 'Speaking Champion',
      description: 'Complete speaking practice for 7 days in a row',
      icon: '🗣️',
      progress: 0,
      maxProgress: 7,
      category: 'speaking',
      rarity: 'rare'
    },
    {
      id: 'perfect_score',
      title: 'Perfect Performance',
      description: 'Achieve a perfect score in any section',
      icon: '🏆',
      progress: 0,
      maxProgress: 1,
      category: 'general',
      rarity: 'epic'
    },
    {
      id: 'writing_master',
      title: 'Writing Master',
      description: 'Complete 50 writing exercises',
      icon: '✍️',
      progress: 0,
      maxProgress: 50,
      category: 'writing',
      rarity: 'rare'
    },
    {
      id: 'early_bird',
      title: 'Early Bird',
      description: 'Practice before 8 AM for 5 days',
      icon: '🌅',
      progress: 0,
      maxProgress: 5,
      category: 'general',
      rarity: 'common'
    },
    {
      id: 'band_12_achiever',
      title: 'Band 12 Achiever',
      description: 'Reach Band 12 in any section',
      icon: '🥇',
      progress: 0,
      maxProgress: 1,
      category: 'general',
      rarity: 'legendary'
    },
    {
      id: 'consistent_learner',
      title: 'Consistent Learner',
      description: 'Study for 30 days in a row',
      icon: '📚',
      progress: 0,
      maxProgress: 30,
      category: 'general',
      rarity: 'epic'
    },
    {
      id: 'vocab_builder',
      title: 'Vocabulary Builder',
      description: 'Learn 100 new words',
      icon: '📖',
      progress: 0,
      maxProgress: 100,
      category: 'general',
      rarity: 'rare'
    }
  ];

  static generateWeeklyGoals(): WeeklyGoal[] {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    return [
      {
        id: 'speaking_practice',
        title: 'Speaking Practice',
        description: 'Complete 3 speaking sessions',
        progress: 0,
        target: 3,
        completed: false,
        dueDate: nextWeek,
        category: 'speaking',
        points: 50
      },
      {
        id: 'writing_exercises',
        title: 'Writing Excellence',
        description: 'Write 5 practice responses',
        progress: 0,
        target: 5,
        completed: false,
        dueDate: nextWeek,
        category: 'writing',
        points: 40
      },
      {
        id: 'reading_time',
        title: 'Reading Marathon',
        description: 'Spend 2 hours on reading practice',
        progress: 0,
        target: 120, // minutes
        completed: false,
        dueDate: nextWeek,
        category: 'reading',
        points: 30
      },
      {
        id: 'listening_sessions',
        title: 'Listening Focus',
        description: 'Complete 10 listening exercises',
        progress: 0,
        target: 10,
        completed: false,
        dueDate: nextWeek,
        category: 'listening',
        points: 35
      }
    ];
  }

  static createInitialProgress(userId: string, targetBand: number = 12): UserProgress {
    return {
      userId,
      overallBandScore: 6.0,
      skillScores: {
        speaking: 6.0,
        writing: 6.5,
        reading: 5.5,
        listening: 6.0
      },
      completedTests: 0,
      totalStudyTime: 0,
      currentStreak: 0,
      longestStreak: 0,
      achievements: this.ACHIEVEMENTS.map(a => ({ ...a })),
      weeklyGoals: this.generateWeeklyGoals(),
      strengths: [],
      improvements: ['Expand vocabulary', 'Practice speaking fluency', 'Improve reading speed'],
      lastActivity: new Date(),
      joinDate: new Date(),
      targetBandScore: targetBand,
      studyPlan: this.generateStudyPlan(6.0, targetBand)
    };
  }

  static generateStudyPlan(currentScore: number, targetScore: number): StudyPlan {
    const currentLevel = this.scoreToBandLevel(currentScore);
    const targetLevel = this.scoreToBandLevel(targetScore);
    const estimatedWeeks = Math.ceil((targetScore - currentScore) * 4);

    const activities: StudyActivity[] = [
      {
        type: 'speaking',
        title: 'Daily Speaking Practice',
        description: 'Practice speaking for 15 minutes daily with various question types',
        estimatedTime: 15,
        difficulty: 'intermediate',
        priority: 1
      },
      {
        type: 'writing',
        title: 'Email Writing Practice',
        description: 'Write formal and informal emails focusing on structure and tone',
        estimatedTime: 25,
        difficulty: 'intermediate',
        priority: 2
      },
      {
        type: 'reading',
        title: 'Reading Comprehension',
        description: 'Practice with academic and general texts, focus on speed and accuracy',
        estimatedTime: 30,
        difficulty: 'intermediate',
        priority: 3
      },
      {
        type: 'listening',
        title: 'Listening Skills Development',
        description: 'Practice with news, conversations, and academic content',
        estimatedTime: 20,
        difficulty: 'intermediate',
        priority: 2
      }
    ];

    return {
      currentLevel,
      targetLevel,
      estimatedTimeToTarget: estimatedWeeks,
      recommendedActivities: activities,
      focusAreas: this.identifyFocusAreas(currentScore),
      nextMilestone: `Reach Band ${Math.ceil(currentScore) + 1}`
    };
  }

  static updateProgress(
    currentProgress: UserProgress, 
    testResult: TestResult
  ): UserProgress {
    const updatedProgress = { ...currentProgress };

    // Update skill scores
    updatedProgress.skillScores[testResult.section as keyof typeof updatedProgress.skillScores] = testResult.bandScore;
    
    // Calculate new overall score
    updatedProgress.overallBandScore = this.calculateOverallScore(updatedProgress.skillScores);
    
    // Update test count and study time
    updatedProgress.completedTests += 1;
    updatedProgress.totalStudyTime += testResult.timeSpent;
    
    // Update streak
    if (this.isConsecutiveDay(updatedProgress.lastActivity)) {
      updatedProgress.currentStreak += 1;
      updatedProgress.longestStreak = Math.max(updatedProgress.longestStreak, updatedProgress.currentStreak);
    } else {
      updatedProgress.currentStreak = 1;
    }
    
    updatedProgress.lastActivity = new Date();
    
    // Check for new achievements
    updatedProgress.achievements = this.checkAchievements(updatedProgress, testResult);
    
    // Update study plan
    updatedProgress.studyPlan = this.generateStudyPlan(
      updatedProgress.overallBandScore, 
      updatedProgress.targetBandScore
    );
    
    return updatedProgress;
  }

  static updateWeeklyGoalProgress(
    progress: UserProgress, 
    goalId: string, 
    increment: number = 1
  ): UserProgress {
    const updatedProgress = { ...progress };
    const goalIndex = updatedProgress.weeklyGoals.findIndex(g => g.id === goalId);
    
    if (goalIndex !== -1) {
      const goal = updatedProgress.weeklyGoals[goalIndex];
      goal.progress = Math.min(goal.progress + increment, goal.target);
      goal.completed = goal.progress >= goal.target;
    }
    
    return updatedProgress;
  }

  private static calculateOverallScore(skillScores: UserProgress['skillScores']): number {
    const scores = Object.values(skillScores);
    return scores.reduce((sum, score) => sum + score, 0) / scores.length;
  }

  private static isConsecutiveDay(lastActivity: Date): boolean {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const lastActivityDate = new Date(lastActivity.getFullYear(), lastActivity.getMonth(), lastActivity.getDate());
    const yesterdayDate = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());
    
    return lastActivityDate.getTime() === yesterdayDate.getTime();
  }

  private static checkAchievements(progress: UserProgress, testResult: TestResult): Achievement[] {
    const achievements = [...progress.achievements];
    
    achievements.forEach(achievement => {
      if (achievement.earnedDate) return; // Already earned
      
      switch (achievement.id) {
        case 'first_test':
          if (progress.completedTests >= 1) {
            achievement.progress = 1;
            achievement.earnedDate = new Date();
          }
          break;
          
        case 'speaking_streak_7':
          if (testResult.section === 'speaking' && progress.currentStreak >= 7) {
            achievement.progress = progress.currentStreak;
            achievement.earnedDate = new Date();
          }
          break;
          
        case 'perfect_score':
          if (testResult.bandScore === 12) {
            achievement.progress = 1;
            achievement.earnedDate = new Date();
          }
          break;
          
        case 'band_12_achiever':
          if (testResult.bandScore === 12) {
            achievement.progress = 1;
            achievement.earnedDate = new Date();
          }
          break;
          
        case 'consistent_learner':
          achievement.progress = progress.currentStreak;
          if (progress.currentStreak >= 30) {
            achievement.earnedDate = new Date();
          }
          break;
      }
    });
    
    return achievements;
  }

  private static scoreToBandLevel(score: number): string {
    if (score >= 10) return 'Advanced (CLB 10-12)';
    if (score >= 8) return 'Upper-Intermediate (CLB 8-9)';
    if (score >= 6) return 'Intermediate (CLB 6-7)';
    if (score >= 4) return 'Lower-Intermediate (CLB 4-5)';
    return 'Beginner (CLB 1-3)';
  }

  private static identifyFocusAreas(currentScore: number): string[] {
    const areas = [];
    
    if (currentScore < 7) {
      areas.push('Basic Grammar and Vocabulary');
      areas.push('Sentence Structure');
    }
    
    if (currentScore < 8) {
      areas.push('Fluency and Coherence');
      areas.push('Task Response');
    }
    
    if (currentScore < 9) {
      areas.push('Advanced Vocabulary Usage');
      areas.push('Complex Grammar Structures');
    }
    
    areas.push('Pronunciation and Intonation');
    areas.push('Time Management');
    
    return areas;
  }

  static getProgressPercentage(current: number, target: number): number {
    return Math.min(100, Math.round((current / target) * 100));
  }

  static getTimeToTarget(currentScore: number, targetScore: number): string {
    const weeks = Math.ceil((targetScore - currentScore) * 4);
    
    if (weeks <= 4) return `${weeks} weeks`;
    if (weeks <= 12) return `${Math.ceil(weeks / 4)} months`;
    return `${Math.ceil(weeks / 52)} years`;
  }

  static generateMotivationalMessage(progress: UserProgress): string {
    const messages = [
      `Great progress! You've completed ${progress.completedTests} tests so far.`,
      `Keep it up! Your current streak is ${progress.currentStreak} days.`,
      `You're on track to reach Band ${progress.targetBandScore}!`,
      `Excellent work! You've studied for ${Math.round(progress.totalStudyTime / 60)} hours total.`,
      `Almost there! You've earned ${progress.achievements.filter(a => a.earnedDate).length} achievements.`
    ];
    
    return messages[Math.floor(Math.random() * messages.length)];
  }
}
