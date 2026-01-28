
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Calendar, Clock, BookOpen, Trophy } from "lucide-react";
import { toast } from "sonner";

interface GoalSettingData {
  currentLevel: string;
  targetBand: number;
  testDate: string;
  dailyHours: number;
  primaryGoal: string;
  weakAreas: string[];
}

interface GoalSettingDialogProps {
  onGoalSet: (data: GoalSettingData) => void;
  trigger?: React.ReactNode;
}

const GoalSettingDialog = ({ onGoalSet, trigger }: GoalSettingDialogProps) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<GoalSettingData>({
    currentLevel: "",
    targetBand: 12,
    testDate: "",
    dailyHours: 1,
    primaryGoal: "",
    weakAreas: []
  });

  const currentLevels = [
    { value: "beginner", label: "Beginner (CLB 1-3)", description: "Basic vocabulary and simple sentences" },
    { value: "elementary", label: "Elementary (CLB 4-5)", description: "Simple conversations and basic writing" },
    { value: "intermediate", label: "Intermediate (CLB 6-7)", description: "Good general communication skills" },
    { value: "upper-intermediate", label: "Upper-Intermediate (CLB 8-9)", description: "Fluent in most situations" },
    { value: "advanced", label: "Advanced (CLB 10-12)", description: "Near-native proficiency" }
  ];

  const skillAreas = [
    "Speaking Fluency",
    "Writing Structure", 
    "Reading Comprehension",
    "Listening Skills",
    "Grammar",
    "Vocabulary",
    "Pronunciation",
    "Time Management"
  ];

  const calculateDaysToTest = () => {
    if (!formData.testDate) return 0;
    const today = new Date();
    const testDate = new Date(formData.testDate);
    const diffTime = testDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const handleWeakAreaToggle = (area: string) => {
    setFormData(prev => ({
      ...prev,
      weakAreas: prev.weakAreas.includes(area)
        ? prev.weakAreas.filter(a => a !== area)
        : [...prev.weakAreas, area]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.currentLevel || !formData.testDate || !formData.primaryGoal) {
      toast.error("Please fill in all required fields");
      return;
    }

    const daysToTest = calculateDaysToTest();
    if (daysToTest <= 0) {
      toast.error("Please select a future test date");
      return;
    }

    onGoalSet(formData);
    setOpen(false);
    toast.success("Your personalized study plan has been created!");
  };

  const daysToTest = calculateDaysToTest();
  const totalStudyHours = daysToTest * formData.dailyHours;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-gradient-to-r from-blue-600 to-green-600">
            <Target className="w-4 h-4 mr-2" />
            Set Learning Goals
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Target className="w-5 h-5 mr-2" />
            Set Your CELPIP Goals
          </DialogTitle>
          <DialogDescription>
            Let's create a personalized study plan based on your goals and timeline
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Current Level */}
          <div className="space-y-3">
            <Label htmlFor="currentLevel">What's your current English level?</Label>
            <Select value={formData.currentLevel} onValueChange={(value) => setFormData(prev => ({...prev, currentLevel: value}))}>
              <SelectTrigger>
                <SelectValue placeholder="Select your current level" />
              </SelectTrigger>
              <SelectContent>
                {currentLevels.map((level) => (
                  <SelectItem key={level.value} value={level.value}>
                    <div className="flex flex-col">
                      <span>{level.label}</span>
                      <span className="text-xs text-muted-foreground">{level.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Target Band and Test Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="targetBand">Target Band Score</Label>
              <Select value={formData.targetBand.toString()} onValueChange={(value) => setFormData(prev => ({...prev, targetBand: parseInt(value)}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[8, 9, 10, 11, 12].map((band) => (
                    <SelectItem key={band} value={band.toString()}>
                      Band {band} {band === 12 && "(Advanced)"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="testDate">Test Date</Label>
              <Input
                id="testDate"
                type="date"
                value={formData.testDate}
                onChange={(e) => setFormData(prev => ({...prev, testDate: e.target.value}))}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          {/* Daily Hours */}
          <div className="space-y-2">
            <Label htmlFor="dailyHours">How many hours can you study daily?</Label>
            <Select value={formData.dailyHours.toString()} onValueChange={(value) => setFormData(prev => ({...prev, dailyHours: parseFloat(value)}))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0.5">30 minutes</SelectItem>
                <SelectItem value="1">1 hour</SelectItem>
                <SelectItem value="1.5">1.5 hours</SelectItem>
                <SelectItem value="2">2 hours</SelectItem>
                <SelectItem value="3">3 hours</SelectItem>
                <SelectItem value="4">4+ hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Primary Goal */}
          <div className="space-y-2">
            <Label htmlFor="primaryGoal">What's your primary goal?</Label>
            <Textarea
              id="primaryGoal"
              placeholder="e.g., I need CELPIP for Canadian immigration, job requirements, university admission..."
              value={formData.primaryGoal}
              onChange={(e) => setFormData(prev => ({...prev, primaryGoal: e.target.value}))}
              rows={3}
            />
          </div>

          {/* Weak Areas */}
          <div className="space-y-3">
            <Label>Which areas would you like to focus on? (Select all that apply)</Label>
            <div className="flex flex-wrap gap-2">
              {skillAreas.map((area) => (
                <Badge
                  key={area}
                  variant={formData.weakAreas.includes(area) ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary/80"
                  onClick={() => handleWeakAreaToggle(area)}
                >
                  {area}
                </Badge>
              ))}
            </div>
          </div>

          {/* Study Plan Preview */}
          {daysToTest > 0 && (
            <Card className="bg-gradient-to-r from-blue-50 to-green-50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Your Study Plan Preview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-blue-600" />
                    <span>{daysToTest} days until test</span>
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 mr-2 text-green-600" />
                    <span>{totalStudyHours} total study hours</span>
                  </div>
                  <div className="flex items-center">
                    <Trophy className="w-4 h-4 mr-2 text-yellow-600" />
                    <span>Target: Band {formData.targetBand}</span>
                  </div>
                  <div className="flex items-center">
                    <Target className="w-4 h-4 mr-2 text-purple-600" />
                    <span>{formData.weakAreas.length} focus areas</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-green-600">
              Create My Study Plan
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default GoalSettingDialog;
