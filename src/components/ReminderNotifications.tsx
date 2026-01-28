
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, X, CheckCircle, AlertTriangle, Heart, Target } from "lucide-react";
import { ReminderData, ReminderSystem } from "@/services/reminderSystem";
import { toast } from "sonner";

interface ReminderNotificationsProps {
  userId: string;
  className?: string;
}

const ReminderNotifications = ({ userId, className }: ReminderNotificationsProps) => {
  const [reminders, setReminders] = useState<ReminderData[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const loadReminders = () => {
      const activeReminders = ReminderSystem.getActiveReminders(userId);
      setReminders(activeReminders);
    };

    loadReminders();
    
    // Check for new reminders every minute
    const interval = setInterval(loadReminders, 60000);
    
    return () => clearInterval(interval);
  }, [userId]);

  const handleMarkAsRead = (reminderId: string) => {
    ReminderSystem.markReminderAsRead(reminderId);
    setReminders(prev => prev.filter(r => r.id !== reminderId));
    toast.success("Reminder marked as read");
  };

  const handleDismiss = (reminderId: string) => {
    ReminderSystem.dismissReminder(reminderId);
    setReminders(prev => prev.filter(r => r.id !== reminderId));
  };

  const handleAction = (reminder: ReminderData) => {
    if (reminder.actionUrl) {
      window.location.href = reminder.actionUrl;
    }
    handleMarkAsRead(reminder.id);
  };

  const getReminderIcon = (type: string) => {
    switch (type) {
      case 'daily_study': return <Target className="w-5 h-5 text-blue-600" />;
      case 'weekly_progress': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'milestone_alert': return <Badge className="w-5 h-5 text-purple-600" />;
      case 'motivation': return <Heart className="w-5 h-5 text-pink-600" />;
      case 'goal_failure': return <AlertTriangle className="w-5 h-5 text-red-600" />;
      default: return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-4 border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-4 border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-4 border-l-green-500 bg-green-50';
      default: return 'border-l-4 border-l-gray-500 bg-gray-50';
    }
  };

  if (reminders.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      {/* Notification Bell */}
      <div className="relative">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="relative"
        >
          <Bell className="w-4 h-4" />
          {reminders.length > 0 && (
            <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
              {reminders.length > 9 ? '9+' : reminders.length}
            </Badge>
          )}
        </Button>

        {/* Dropdown Notifications */}
        {isExpanded && (
          <div className="absolute right-0 top-full mt-2 w-96 max-h-96 overflow-y-auto z-50 bg-white border rounded-lg shadow-lg">
            <div className="p-3 border-b">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Notifications</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsExpanded(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="max-h-80 overflow-y-auto">
              {reminders.map((reminder) => (
                <div
                  key={reminder.id}
                  className={`p-3 border-b hover:bg-gray-50 ${getPriorityStyle(reminder.priority)}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {getReminderIcon(reminder.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-gray-900 truncate">
                          {reminder.title}
                        </h4>
                        <Badge
                          variant={reminder.priority === 'high' ? 'destructive' : 'secondary'}
                          className="ml-2 text-xs"
                        >
                          {reminder.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {reminder.message}
                      </p>
                      <div className="flex items-center space-x-2 mt-2">
                        {reminder.actionUrl && (
                          <Button
                            size="sm"
                            onClick={() => handleAction(reminder)}
                            className="text-xs"
                          >
                            Take Action
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMarkAsRead(reminder.id)}
                          className="text-xs"
                        >
                          Mark Read
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDismiss(reminder.id)}
                          className="text-xs"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Failure-specific suggestions */}
                  {reminder.type === 'goal_failure' && reminder.metadata?.suggestedActions && (
                    <div className="mt-3 p-2 bg-blue-50 rounded text-xs">
                      <div className="font-medium text-blue-800 mb-1">Suggestions:</div>
                      <ul className="text-blue-700 space-y-1">
                        {reminder.metadata.suggestedActions.map((action: string, index: number) => (
                          <li key={index}>• {action}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReminderNotifications;
