
import { StudyPlan } from './studyPlanGenerator';

interface ReminderData {
  id: string;
  userId: string;
  type: 'daily_study' | 'weekly_progress' | 'milestone_alert' | 'motivation' | 'goal_failure';
  title: string;
  message: string;
  scheduledFor: Date;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  actionUrl?: string;
  metadata?: Record<string, any>;
}

interface UserProgress {
  dailyStudyHours: number;
  weeklyTestsCompleted: number;
  currentWeek: number;
  lastStudyDate: Date;
  consecutiveDaysMissed: number;
  currentBandScore: number;
  targetProgress: number; // Percentage of where they should be
  actualProgress: number; // Percentage of where they actually are
}

export class ReminderSystem {
  private static reminders: ReminderData[] = [];
  private static readonly MOTIVATIONAL_MESSAGES = [
    "You're doing great! Keep up the momentum! 🚀",
    "Every practice session brings you closer to your goal! 💪",
    "Remember why you started - you've got this! 🎯",
    "Small steps daily lead to big achievements! ⭐",
    "Your future self will thank you for today's effort! 🌟",
    "Progress, not perfection. Keep moving forward! 📈",
    "You're stronger than your excuses! 💪",
    "Success is the sum of small efforts repeated daily! 🔥"
  ];

  private static readonly FAILURE_MESSAGES = [
    "Don't let yesterday's missed session define today. Let's get back on track! 💪",
    "It's okay to stumble - champions get back up. Ready to restart? 🏆",
    "Your goals are still achievable! Let's adjust your plan and keep moving. 🎯",
    "Every expert was once a beginner who never gave up. You've got this! 🌟",
    "A small step today is better than no step at all. Let's begin! 👣",
    "Your future success is worth today's effort. Let's restart together! 🚀"
  ];

  static scheduleReminders(studyPlan: StudyPlan): void {
    if (!studyPlan.reminderSettings.enabled) return;

    this.scheduleDailyReminders(studyPlan);
    this.scheduleWeeklyProgressReminders(studyPlan);
    this.scheduleMilestoneReminders(studyPlan);
    this.scheduleMotivationalReminders(studyPlan);
  }

  private static scheduleDailyReminders(studyPlan: StudyPlan): void {
    if (!studyPlan.reminderSettings.dailyReminder) return;

    const startDate = new Date();
    const endDate = new Date(studyPlan.goalData.testDate);
    const reminderTime = studyPlan.reminderSettings.reminderTime;

    for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 1)) {
      const [hours, minutes] = reminderTime.split(':').map(Number);
      const scheduledTime = new Date(date);
      scheduledTime.setHours(hours, minutes, 0, 0);

      if (scheduledTime > new Date()) { // Only schedule future reminders
        this.addReminder({
          id: `daily_${date.toISOString().split('T')[0]}`,
          userId: studyPlan.userId,
          type: 'daily_study',
          title: 'Daily Study Reminder',
          message: `Time for your ${studyPlan.goalData.dailyHours} hour CELPIP study session! 📚`,
          scheduledFor: scheduledTime,
          isRead: false,
          priority: 'medium',
          actionUrl: '/dashboard',
          metadata: { dailyHours: studyPlan.goalData.dailyHours }
        });
      }
    }
  }

  private static scheduleWeeklyProgressReminders(studyPlan: StudyPlan): void {
    if (!studyPlan.reminderSettings.weeklyProgress) return;

    studyPlan.weeklyPlans.forEach((week, index) => {
      const weekStartDate = new Date();
      weekStartDate.setDate(weekStartDate.getDate() + (index * 7));
      weekStartDate.setHours(18, 0, 0, 0); // 6 PM on start of week

      this.addReminder({
        id: `weekly_progress_${week.week}`,
        userId: studyPlan.userId,
        type: 'weekly_progress',
        title: `Week ${week.week} Progress Check`,
        message: `How did your study week go? Let's review your progress and plan ahead! 📊`,
        scheduledFor: weekStartDate,
        isRead: false,
        priority: 'medium',
        actionUrl: '/progress',
        metadata: { week: week.week, focus: week.focus }
      });
    });
  }

  private static scheduleMilestoneReminders(studyPlan: StudyPlan): void {
    if (!studyPlan.reminderSettings.milestoneAlerts) return;

    studyPlan.milestones.forEach(milestone => {
      const milestoneDate = new Date();
      milestoneDate.setDate(milestoneDate.getDate() + (milestone.week * 7));
      milestoneDate.setHours(9, 0, 0, 0);

      this.addReminder({
        id: `milestone_${milestone.week}`,
        userId: studyPlan.userId,
        type: 'milestone_alert',
        title: milestone.title,
        message: `🎯 ${milestone.description} - Time to assess your progress!`,
        scheduledFor: milestoneDate,
        isRead: false,
        priority: 'high',
        actionUrl: '/test',
        metadata: { 
          targetScore: milestone.targetScore,
          assessmentType: milestone.assessmentType 
        }
      });
    });
  }

  private static scheduleMotivationalReminders(studyPlan: StudyPlan): void {
    if (!studyPlan.reminderSettings.motivationalMessages) return;

    // Schedule motivational messages every 3 days
    const startDate = new Date();
    const endDate = new Date(studyPlan.goalData.testDate);

    for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 3)) {
      const scheduledTime = new Date(date);
      scheduledTime.setHours(12, 0, 0, 0); // Noon

      if (scheduledTime > new Date()) {
        const randomMessage = this.MOTIVATIONAL_MESSAGES[
          Math.floor(Math.random() * this.MOTIVATIONAL_MESSAGES.length)
        ];

        this.addReminder({
          id: `motivation_${date.toISOString().split('T')[0]}`,
          userId: studyPlan.userId,
          type: 'motivation',
          title: 'Motivation Boost',
          message: randomMessage,
          scheduledFor: scheduledTime,
          isRead: false,
          priority: 'low',
          metadata: { type: 'motivational' }
        });
      }
    }
  }

  static checkForGoalFailures(userId: string, userProgress: UserProgress, studyPlan: StudyPlan): void {
    const failureReasons = this.analyzeFailures(userProgress, studyPlan);
    
    if (failureReasons.length > 0) {
      this.sendFailureReminder(userId, failureReasons, studyPlan);
    }
  }

  private static analyzeFailures(progress: UserProgress, plan: StudyPlan): string[] {
    const failures: string[] = [];
    
    // Check if user is behind on daily hours
    if (progress.dailyStudyHours < plan.progressTracking.requiredDailyHours * 0.7) {
      failures.push('daily_hours');
    }
    
    // Check consecutive missed days
    if (progress.consecutiveDaysMissed >= 3) {
      failures.push('consecutive_days');
    }
    
    // Check if significantly behind target progress
    if (progress.actualProgress < progress.targetProgress * 0.8) {
      failures.push('overall_progress');
    }
    
    // Check weekly test completion
    if (progress.weeklyTestsCompleted < plan.progressTracking.weeklyTestTarget * 0.5) {
      failures.push('test_completion');
    }
    
    return failures;
  }

  private static sendFailureReminder(userId: string, failures: string[], plan: StudyPlan): void {
    const failureMessage = this.generateFailureMessage(failures);
    const randomEncouragement = this.FAILURE_MESSAGES[
      Math.floor(Math.random() * this.FAILURE_MESSAGES.length)
    ];

    this.addReminder({
      id: `failure_reminder_${Date.now()}`,
      userId,
      type: 'goal_failure',
      title: 'Let\'s Get Back on Track!',
      message: `${failureMessage}\n\n${randomEncouragement}`,
      scheduledFor: new Date(),
      isRead: false,
      priority: 'high',
      actionUrl: '/dashboard',
      metadata: { failures, suggestedActions: this.getSuggestedActions(failures) }
    });
  }

  private static generateFailureMessage(failures: string[]): string {
    const messages = {
      daily_hours: "You've been studying less than your target daily hours.",
      consecutive_days: "You've missed several study sessions in a row.",
      overall_progress: "Your progress is behind your target timeline.",
      test_completion: "You're behind on completing practice tests."
    };

    const failureTexts = failures.map(f => messages[f as keyof typeof messages]).filter(Boolean);
    return failureTexts.join(' ');
  }

  private static getSuggestedActions(failures: string[]): string[] {
    const actionMap = {
      daily_hours: "Try breaking study time into smaller 15-minute sessions",
      consecutive_days: "Set a phone reminder and start with just 10 minutes today",
      overall_progress: "Let's adjust your study plan to be more realistic",
      test_completion: "Focus on shorter practice exercises before full tests"
    };

    return failures.map(f => actionMap[f as keyof typeof actionMap]).filter(Boolean);
  }

  static getActiveReminders(userId: string): ReminderData[] {
    const now = new Date();
    return this.reminders.filter(
      reminder => 
        reminder.userId === userId && 
        !reminder.isRead && 
        reminder.scheduledFor <= now
    ).sort((a, b) => {
      // Sort by priority, then by scheduled time
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      return a.scheduledFor.getTime() - b.scheduledFor.getTime();
    });
  }

  static markReminderAsRead(reminderId: string): void {
    const reminder = this.reminders.find(r => r.id === reminderId);
    if (reminder) {
      reminder.isRead = true;
    }
  }

  static dismissReminder(reminderId: string): void {
    this.reminders = this.reminders.filter(r => r.id !== reminderId);
  }

  private static addReminder(reminder: ReminderData): void {
    this.reminders.push(reminder);
  }

  static clearUserReminders(userId: string): void {
    this.reminders = this.reminders.filter(r => r.userId !== userId);
  }

  // Simulate browser notifications (in a real app, you'd use the Notifications API)
  static showBrowserNotification(reminder: ReminderData): void {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(reminder.title, {
        body: reminder.message,
        icon: '/favicon.ico',
        badge: '/favicon.ico'
      });
    }
  }

  static requestNotificationPermission(): Promise<NotificationPermission> {
    if ('Notification' in window) {
      return Notification.requestPermission();
    }
    return Promise.resolve('denied');
  }
}

export type { ReminderData, UserProgress };
