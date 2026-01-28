
interface GoalData {
  currentLevel: string;
  targetBand: number;
  testDate: string;
  dailyHours: number;
  primaryGoal: string;
  weakAreas: string[];
}

interface StudyPlanTask {
  id: string;
  title: string;
  description: string;
  estimatedTime: number; // in minutes
  priority: 'high' | 'medium' | 'low';
  skill: 'speaking' | 'writing' | 'reading' | 'listening' | 'general';
  type: 'practice' | 'test' | 'review' | 'vocabulary';
  frequency: 'daily' | 'weekly' | 'biweekly';
}

interface WeeklyPlan {
  week: number;
  focus: string;
  tasks: StudyPlanTask[];
  practiceTests: number;
  mockTests: number;
  vocabularyGoal: number;
}

interface StudyPlan {
  id: string;
  userId: string;
  goalData: GoalData;
  totalWeeks: number;
  weeklyPlans: WeeklyPlan[];
  milestones: Milestone[];
  reminderSettings: ReminderSettings;
  createdAt: Date;
  progressTracking: ProgressTrackingConfig;
}

interface Milestone {
  week: number;
  title: string;
  description: string;
  targetScore: number;
  assessmentType: 'mock_test' | 'skill_assessment' | 'progress_check';
}

interface ReminderSettings {
  dailyReminder: boolean;
  weeklyProgress: boolean;
  milestoneAlerts: boolean;
  motivationalMessages: boolean;
  reminderTime: string; // HH:MM format
  enabled: boolean;
}

interface ProgressTrackingConfig {
  requiredDailyHours: number;
  weeklyTestTarget: number;
  vocabularyTarget: number;
  skillProgressTargets: {
    speaking: number;
    writing: number;
    reading: number;
    listening: number;
  };
}

export class StudyPlanGenerator {
  private static readonly LEVEL_MULTIPLIERS = {
    beginner: 1.5,
    elementary: 1.3,
    intermediate: 1.0,
    'upper-intermediate': 0.8,
    advanced: 0.6
  };

  private static readonly SKILL_TASKS = {
    speaking: [
      { title: 'Daily Speaking Practice', time: 20, type: 'practice' as const },
      { title: 'Pronunciation Drills', time: 15, type: 'practice' as const },
      { title: 'Fluency Building', time: 25, type: 'practice' as const },
      { title: 'Mock Speaking Test', time: 30, type: 'test' as const }
    ],
    writing: [
      { title: 'Email Writing Practice', time: 30, type: 'practice' as const },
      { title: 'Essay Structure Practice', time: 25, type: 'practice' as const },
      { title: 'Grammar Review', time: 20, type: 'review' as const },
      { title: 'Timed Writing Test', time: 35, type: 'test' as const }
    ],
    reading: [
      { title: 'Reading Comprehension', time: 25, type: 'practice' as const },
      { title: 'Speed Reading Practice', time: 20, type: 'practice' as const },
      { title: 'Vocabulary in Context', time: 15, type: 'vocabulary' as const },
      { title: 'Reading Mock Test', time: 30, type: 'test' as const }
    ],
    listening: [
      { title: 'News Listening Practice', time: 20, type: 'practice' as const },
      { title: 'Conversation Practice', time: 15, type: 'practice' as const },
      { title: 'Note-taking Skills', time: 20, type: 'practice' as const },
      { title: 'Listening Mock Test', time: 25, type: 'test' as const }
    ]
  };

  static generateStudyPlan(goalData: GoalData, userId: string): StudyPlan {
    const daysToTest = this.calculateDaysToTest(goalData.testDate);
    const totalWeeks = Math.ceil(daysToTest / 7);
    const levelMultiplier = this.LEVEL_MULTIPLIERS[goalData.currentLevel as keyof typeof this.LEVEL_MULTIPLIERS] || 1.0;
    
    const weeklyPlans = this.generateWeeklyPlans(goalData, totalWeeks, levelMultiplier);
    const milestones = this.generateMilestones(totalWeeks, goalData.targetBand);
    const progressTracking = this.generateProgressTracking(goalData);

    return {
      id: `plan_${Date.now()}`,
      userId,
      goalData,
      totalWeeks,
      weeklyPlans,
      milestones,
      reminderSettings: {
        dailyReminder: true,
        weeklyProgress: true,
        milestoneAlerts: true,
        motivationalMessages: true,
        reminderTime: '09:00',
        enabled: true
      },
      createdAt: new Date(),
      progressTracking
    };
  }

  private static calculateDaysToTest(testDate: string): number {
    const today = new Date();
    const test = new Date(testDate);
    return Math.ceil((test.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  }

  private static generateWeeklyPlans(goalData: GoalData, totalWeeks: number, levelMultiplier: number): WeeklyPlan[] {
    const plans: WeeklyPlan[] = [];
    const dailyMinutes = goalData.dailyHours * 60;
    const weeklyMinutes = dailyMinutes * 7;

    for (let week = 1; week <= totalWeeks; week++) {
      const weekProgress = week / totalWeeks;
      const focus = this.getWeeklyFocus(week, totalWeeks, goalData.weakAreas);
      
      const tasks = this.generateWeeklyTasks(
        goalData,
        week,
        weeklyMinutes,
        levelMultiplier,
        focus
      );

      // Calculate tests based on week and intensity
      const practiceTests = week <= totalWeeks * 0.7 ? 2 : 3; // More tests towards end
      const mockTests = week % 2 === 0 ? 1 : 0; // Mock test every 2 weeks

      plans.push({
        week,
        focus,
        tasks,
        practiceTests,
        mockTests,
        vocabularyGoal: Math.ceil(20 * levelMultiplier) // Adjust vocab goal by level
      });
    }

    return plans;
  }

  private static getWeeklyFocus(week: number, totalWeeks: number, weakAreas: string[]): string {
    const phase = week / totalWeeks;
    
    if (phase <= 0.3) return 'Foundation Building'; // First 30%
    if (phase <= 0.6) return 'Skill Development'; // Middle 30%
    if (phase <= 0.8) return 'Practice & Application'; // Next 20%
    return 'Test Preparation & Review'; // Final 20%
  }

  private static generateWeeklyTasks(
    goalData: GoalData,
    week: number,
    weeklyMinutes: number,
    levelMultiplier: number,
    focus: string
  ): StudyPlanTask[] {
    const tasks: StudyPlanTask[] = [];
    let remainingMinutes = weeklyMinutes;

    // Prioritize weak areas
    const prioritySkills = this.mapWeakAreasToSkills(goalData.weakAreas);
    const allSkills = ['speaking', 'writing', 'reading', 'listening'] as const;
    
    // Distribute time based on priorities
    prioritySkills.forEach((skill, index) => {
      const skillTasks = this.SKILL_TASKS[skill];
      const timeAllocation = index < 2 ? remainingMinutes * 0.3 : remainingMinutes * 0.2;
      
      skillTasks.forEach((taskTemplate, taskIndex) => {
        if (timeAllocation > taskTemplate.time) {
          tasks.push({
            id: `${skill}_${week}_${taskIndex}`,
            title: taskTemplate.title,
            description: `${focus} - ${taskTemplate.title} for ${skill}`,
            estimatedTime: Math.ceil(taskTemplate.time * levelMultiplier),
            priority: index < 2 ? 'high' : 'medium',
            skill: skill,
            type: taskTemplate.type,
            frequency: taskTemplate.type === 'test' ? 'weekly' : 'daily'
          });
        }
      });
    });

    // Add general tasks
    if (week % 3 === 0) { // Every 3 weeks
      tasks.push({
        id: `progress_review_${week}`,
        title: 'Progress Review & Analysis',
        description: 'Review your progress and adjust study strategies',
        estimatedTime: 30,
        priority: 'high',
        skill: 'general',
        type: 'review',
        frequency: 'weekly'
      });
    }

    return tasks;
  }

  private static mapWeakAreasToSkills(weakAreas: string[]): ('speaking' | 'writing' | 'reading' | 'listening')[] {
    const skillMap: Record<string, 'speaking' | 'writing' | 'reading' | 'listening'> = {
      'Speaking Fluency': 'speaking',
      'Pronunciation': 'speaking',
      'Writing Structure': 'writing',
      'Grammar': 'writing',
      'Reading Comprehension': 'reading',
      'Vocabulary': 'reading',
      'Listening Skills': 'listening',
      'Time Management': 'reading' // Default to reading for time management
    };

    const mappedSkills = weakAreas.map(area => skillMap[area]).filter(Boolean);
    const uniqueSkills = [...new Set(mappedSkills)];
    
    // Ensure all skills are included, prioritizing weak areas
    const allSkills: ('speaking' | 'writing' | 'reading' | 'listening')[] = ['speaking', 'writing', 'reading', 'listening'];
    return [...uniqueSkills, ...allSkills.filter(skill => !uniqueSkills.includes(skill))];
  }

  private static generateMilestones(totalWeeks: number, targetBand: number): Milestone[] {
    const milestones: Milestone[] = [];
    const milestoneWeeks = [
      Math.ceil(totalWeeks * 0.25),
      Math.ceil(totalWeeks * 0.5),
      Math.ceil(totalWeeks * 0.75),
      totalWeeks
    ];

    milestoneWeeks.forEach((week, index) => {
      const progressScore = 6 + ((targetBand - 6) * (index + 1) / 4);
      
      milestones.push({
        week,
        title: `Milestone ${index + 1}`,
        description: this.getMilestoneDescription(index + 1, progressScore),
        targetScore: Math.round(progressScore * 10) / 10,
        assessmentType: index === milestoneWeeks.length - 1 ? 'mock_test' : 'progress_check'
      });
    });

    return milestones;
  }

  private static getMilestoneDescription(milestone: number, score: number): string {
    const descriptions = [
      `Foundation Assessment - Target Band ${score}`,
      `Mid-point Evaluation - Target Band ${score}`,
      `Advanced Skills Check - Target Band ${score}`,
      `Final Readiness Test - Target Band ${score}`
    ];
    return descriptions[milestone - 1] || `Milestone ${milestone}`;
  }

  private static generateProgressTracking(goalData: GoalData): ProgressTrackingConfig {
    return {
      requiredDailyHours: goalData.dailyHours,
      weeklyTestTarget: 3,
      vocabularyTarget: 20,
      skillProgressTargets: {
        speaking: goalData.targetBand,
        writing: goalData.targetBand,
        reading: goalData.targetBand,
        listening: goalData.targetBand
      }
    };
  }

  static adjustPlanForProgress(plan: StudyPlan, currentProgress: any): StudyPlan {
    // Adjust the plan based on current progress
    // This would analyze if user is behind/ahead of schedule
    // and modify upcoming weeks accordingly
    
    const adjustedPlan = { ...plan };
    
    // Example adjustment logic
    if (currentProgress.averageDailyHours < plan.progressTracking.requiredDailyHours) {
      // User is behind - intensify the plan
      adjustedPlan.weeklyPlans = adjustedPlan.weeklyPlans.map(week => ({
        ...week,
        practiceTests: week.practiceTests + 1,
        vocabularyGoal: Math.ceil(week.vocabularyGoal * 1.2)
      }));
    }
    
    return adjustedPlan;
  }
}

export type { StudyPlan, WeeklyPlan, StudyPlanTask, Milestone, ReminderSettings };
