import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowRight, 
  ArrowLeft, 
  Sparkles,
  CheckCircle2,
  Plus,
  Trash2,
  Edit,
  Save
} from "lucide-react";
import Header from "@/components/Header";
import { apiFetch } from "@/lib/api";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface Module {
  title: string;
  description?: string;
  orderNumber: number;
  estimatedHours?: number;
  lessons: Array<{
    title: string;
    content?: string;
    orderNumber: number;
    estimatedMinutes?: number;
    lessonType?: string;
  }>;
}

const CourseWizard = () => {
  const [step, setStep] = useState(1);
  const [courseData, setCourseData] = useState({
    title: "",
    description: "",
    skill: "",
    testType: "celpip-general",
    section: "",
    difficulty: "beginner",
    targetAudience: "intermediate",
    isFree: true,
    requiredSubscription: "",
    weeksDuration: 4,
    hoursPerWeek: 3,
  });
  const [generatedStructure, setGeneratedStructure] = useState<{ modules: Module[] } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateStructureMutation = useMutation({
    mutationFn: async (params: any) => {
      return apiFetch<{ structure: { modules: Module[] } }>(
        "/admin/courses/generate-structure",
        {
          method: "POST",
          body: JSON.stringify(params),
        }
      );
    },
    onSuccess: (data) => {
      setGeneratedStructure(data.structure);
      setIsGenerating(false);
      toast.success("Course structure generated successfully!");
      setStep(3); // Move to review step
    },
    onError: (error: Error) => {
      setIsGenerating(false);
      toast.error(`Failed to generate structure: ${error.message}`);
    },
  });

  const createCourseMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiFetch<{ id: string }>("/admin/courses", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast.success("Course created successfully!");
      // Reset form
      setStep(1);
      setCourseData({
        title: "",
        description: "",
        skill: "",
        testType: "celpip-general",
        section: "",
        difficulty: "beginner",
        targetAudience: "intermediate",
        isFree: true,
        requiredSubscription: "",
        weeksDuration: 4,
        hoursPerWeek: 3,
      });
      setGeneratedStructure(null);
    },
    onError: (error: Error) => {
      toast.error(`Failed to create course: ${error.message}`);
    },
  });

  const handleGenerateStructure = () => {
    if (!courseData.skill) {
      toast.error("Please select a skill to teach");
      return;
    }
    setIsGenerating(true);
    generateStructureMutation.mutate({
      skill: courseData.skill,
      courseTitle: courseData.title || undefined,
      targetAudience: courseData.targetAudience,
      weeksDuration: courseData.weeksDuration,
      hoursPerWeek: courseData.hoursPerWeek,
    });
  };

  const handleCreateCourse = () => {
    if (!courseData.title.trim()) {
      toast.error("Please enter a course title");
      return;
    }

    if (!generatedStructure || generatedStructure.modules.length === 0) {
      toast.error("Please generate a course structure first");
      return;
    }

    const estimatedHours = courseData.weeksDuration * courseData.hoursPerWeek;

    createCourseMutation.mutate({
      title: courseData.title,
      description: courseData.description || undefined,
      testType: courseData.testType || undefined,
      section: courseData.section || undefined,
      difficulty: courseData.difficulty,
      isFree: courseData.isFree,
      requiredSubscription: courseData.requiredSubscription || undefined,
      estimatedHours,
      modules: generatedStructure.modules.map((module, idx) => ({
        title: module.title,
        description: module.description,
        orderNumber: idx + 1,
        lessons: module.lessons.map((lesson, lessonIdx) => ({
          title: lesson.title,
          content: lesson.content,
          orderNumber: lessonIdx + 1,
          estimatedMinutes: lesson.estimatedMinutes,
          lessonType: lesson.lessonType,
        })),
      })),
    });
  };

  const progress = (step / 4) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Course Creation Wizard</h1>
          <p className="text-muted-foreground">
            Create structured courses with AI assistance
          </p>
          <Progress value={progress} className="mt-4" />
        </div>

        {/* Step 1: Basic Information */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Step 1: Basic Information</CardTitle>
              <CardDescription>
                Tell us about the course you want to create
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="skill">What skill do you want to teach? *</Label>
                <Select
                  value={courseData.skill}
                  onValueChange={(value) =>
                    setCourseData({ ...courseData, skill: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a skill" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="listening">Listening</SelectItem>
                    <SelectItem value="writing">Writing</SelectItem>
                    <SelectItem value="reading">Reading</SelectItem>
                    <SelectItem value="speaking">Speaking</SelectItem>
                    <SelectItem value="vocabulary">Vocabulary Building</SelectItem>
                    <SelectItem value="general">General Test Prep</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Course Title</Label>
                <Input
                  id="title"
                  value={courseData.title}
                  onChange={(e) =>
                    setCourseData({ ...courseData, title: e.target.value })
                  }
                  placeholder="Master CELPIP Writing - Email & Survey Responses"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={courseData.description}
                  onChange={(e) =>
                    setCourseData({ ...courseData, description: e.target.value })
                  }
                  placeholder="Learn to score 9+ in CELPIP Writing through structured practice..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="testType">Test Type</Label>
                  <Select
                    value={courseData.testType}
                    onValueChange={(value) =>
                      setCourseData({ ...courseData, testType: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="celpip-general">CELPIP General</SelectItem>
                      <SelectItem value="celpip-general-ls">CELPIP General LS</SelectItem>
                      <SelectItem value="ielts-academic">IELTS Academic</SelectItem>
                      <SelectItem value="ielts-general">IELTS General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="section">Section (optional)</Label>
                  <Select
                    value={courseData.section}
                    onValueChange={(value) =>
                      setCourseData({ ...courseData, section: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All sections" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Sections</SelectItem>
                      <SelectItem value="listening">Listening</SelectItem>
                      <SelectItem value="reading">Reading</SelectItem>
                      <SelectItem value="writing">Writing</SelectItem>
                      <SelectItem value="speaking">Speaking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="difficulty">Difficulty</Label>
                  <Select
                    value={courseData.difficulty}
                    onValueChange={(value) =>
                      setCourseData({ ...courseData, difficulty: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="targetAudience">Target Audience</Label>
                  <Select
                    value={courseData.targetAudience}
                    onValueChange={(value) =>
                      setCourseData({ ...courseData, targetAudience: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Complete Beginners</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button onClick={() => setStep(2)} className="w-full">
                Next: Course Structure
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Course Structure */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Step 2: Course Structure</CardTitle>
              <CardDescription>
                Configure the course duration and structure
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weeksDuration">Duration (weeks)</Label>
                  <Input
                    id="weeksDuration"
                    type="number"
                    min="1"
                    max="12"
                    value={courseData.weeksDuration}
                    onChange={(e) =>
                      setCourseData({
                        ...courseData,
                        weeksDuration: parseInt(e.target.value) || 4,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hoursPerWeek">Hours per Week</Label>
                  <Input
                    id="hoursPerWeek"
                    type="number"
                    min="1"
                    max="20"
                    value={courseData.hoursPerWeek}
                    onChange={(e) =>
                      setCourseData({
                        ...courseData,
                        hoursPerWeek: parseInt(e.target.value) || 3,
                      })
                    }
                  />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Total Course Hours</span>
                </div>
                <p className="text-2xl font-bold text-blue-600">
                  {courseData.weeksDuration * courseData.hoursPerWeek} hours
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {courseData.weeksDuration} weeks × {courseData.hoursPerWeek} hours/week
                </p>
              </div>

              <div className="space-y-2">
                <Label>Pricing</Label>
                <RadioGroup
                  value={courseData.isFree ? "free" : "paid"}
                  onValueChange={(value) =>
                    setCourseData({ ...courseData, isFree: value === "free" })
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="free" id="free" />
                    <Label htmlFor="free">Free</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="paid" id="paid" />
                    <Label htmlFor="paid">Paid / Premium Only</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={handleGenerateStructure}
                  disabled={isGenerating || !courseData.skill}
                  className="flex-1"
                >
                  {isGenerating ? (
                    "Generating..."
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Course Structure
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Review Structure */}
        {step === 3 && generatedStructure && (
          <Card>
            <CardHeader>
              <CardTitle>Step 3: Review Course Structure</CardTitle>
              <CardDescription>
                Review and edit the AI-generated course structure
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {generatedStructure.modules.map((module, moduleIdx) => (
                  <Card key={moduleIdx}>
                    <CardHeader>
                      <CardTitle className="text-lg">
                        Module {moduleIdx + 1}: {module.title}
                      </CardTitle>
                      {module.description && (
                        <CardDescription>{module.description}</CardDescription>
                      )}
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {module.lessons.map((lesson, lessonIdx) => (
                          <div
                            key={lessonIdx}
                            className="flex items-center gap-2 p-2 bg-muted rounded"
                          >
                            <Badge variant="outline">
                              Lesson {lessonIdx + 1}
                            </Badge>
                            <span className="flex-1">{lesson.title}</span>
                            {lesson.estimatedMinutes && (
                              <Badge variant="secondary">
                                {lesson.estimatedMinutes} min
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={handleCreateCourse}
                  disabled={createCourseMutation.isPending}
                  className="flex-1"
                >
                  {createCourseMutation.isPending ? (
                    "Creating..."
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Create Course
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Success Step */}
        {step === 4 && (
          <Card>
            <CardContent className="pt-6 text-center">
              <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Course Created Successfully!</h2>
              <p className="text-muted-foreground mb-6">
                Your course has been created and is ready for content addition.
              </p>
              <Button onClick={() => setStep(1)}>Create Another Course</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default CourseWizard;
