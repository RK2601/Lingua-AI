import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Plus, 
  Trash2, 
  Search,
  Save,
  Play,
  CheckCircle2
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

interface Question {
  id: string;
  section: string;
  questionType: string;
  difficulty: string;
  content: any;
  isActive: boolean;
}

interface MockExamData {
  title: string;
  description: string;
  testType: string;
  listeningQuestions: string[];
  readingQuestions: string[];
  writingQuestions: string[];
  speakingQuestions: string[];
  difficulty?: string;
}

const MockExamBuilder = () => {
  const [examData, setExamData] = useState<MockExamData>({
    title: "",
    description: "",
    testType: "celpip-general",
    listeningQuestions: [],
    readingQuestions: [],
    writingQuestions: [],
    speakingQuestions: [],
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState<"listening" | "reading" | "writing" | "speaking">("listening");

  const { data: questionsData } = useQuery({
    queryKey: ["admin-questions", selectedSection],
    queryFn: () =>
      apiFetch<{ questions: Question[]; total: number }>(
        `/admin/questions?section=${selectedSection}&isActive=true`
      ),
  });

  const queryClient = useQueryClient();

  const createMockExamMutation = useMutation({
    mutationFn: async (data: MockExamData) => {
      return apiFetch<{ id: string }>("/admin/mock-exams", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mock-exams"] });
      toast.success("Mock exam created successfully!");
      // Reset form
      setExamData({
        title: "",
        description: "",
        testType: "celpip-general",
        listeningQuestions: [],
        readingQuestions: [],
        writingQuestions: [],
        speakingQuestions: [],
      });
    },
    onError: (error: Error) => {
      toast.error(`Failed to create mock exam: ${error.message}`);
    },
  });

  const availableQuestions = questionsData?.questions || [];
  const filteredQuestions = availableQuestions.filter((q) => {
    const searchLower = searchQuery.toLowerCase();
    const prompt = q.content?.prompt || q.content?.question || "";
    return prompt.toLowerCase().includes(searchLower);
  });

  const selectedQuestions = examData[`${selectedSection}Questions` as keyof MockExamData] as string[];

  const toggleQuestion = (questionId: string) => {
    const key = `${selectedSection}Questions` as keyof MockExamData;
    const current = examData[key] as string[];
    if (current.includes(questionId)) {
      setExamData({
        ...examData,
        [key]: current.filter((id) => id !== questionId),
      });
    } else {
      setExamData({
        ...examData,
        [key]: [...current, questionId],
      });
    }
  };

  const handleSave = () => {
    if (!examData.title.trim()) {
      toast.error("Please enter a title for the mock exam");
      return;
    }

    const totalQuestions =
      examData.listeningQuestions.length +
      examData.readingQuestions.length +
      examData.writingQuestions.length +
      examData.speakingQuestions.length;

    if (totalQuestions === 0) {
      toast.error("Please select at least one question");
      return;
    }

    createMockExamMutation.mutate(examData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Mock Exam Builder</h1>
          <p className="text-muted-foreground">
            Create full-length mock exams by selecting questions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Exam Details */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Exam Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    value={examData.title}
                    onChange={(e) =>
                      setExamData({ ...examData, title: e.target.value })
                    }
                    placeholder="CELPIP Full Length Mock Test 1"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={examData.description}
                    onChange={(e) =>
                      setExamData({ ...examData, description: e.target.value })
                    }
                    placeholder="A comprehensive full-length CELPIP mock test..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="testType">Test Type</Label>
                  <Select
                    value={examData.testType}
                    onValueChange={(value) =>
                      setExamData({ ...examData, testType: value })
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
                  <Label>Question Summary</Label>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Listening:</span>
                      <Badge>{examData.listeningQuestions.length}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Reading:</span>
                      <Badge>{examData.readingQuestions.length}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Writing:</span>
                      <Badge>{examData.writingQuestions.length}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Speaking:</span>
                      <Badge>{examData.speakingQuestions.length}</Badge>
                    </div>
                    <div className="flex justify-between font-medium pt-2 border-t">
                      <span>Total:</span>
                      <Badge variant="default">
                        {examData.listeningQuestions.length +
                          examData.readingQuestions.length +
                          examData.writingQuestions.length +
                          examData.speakingQuestions.length}
                      </Badge>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleSave}
                  disabled={createMockExamMutation.isPending}
                  className="w-full"
                >
                  {createMockExamMutation.isPending ? (
                    "Creating..."
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Create Mock Exam
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right: Question Selection */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Select Questions</CardTitle>
                <CardDescription>
                  Choose questions for each section of the mock exam
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs
                  value={selectedSection}
                  onValueChange={(value) =>
                    setSelectedSection(
                      value as "listening" | "reading" | "writing" | "speaking"
                    )
                  }
                >
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="listening">
                      Listening ({examData.listeningQuestions.length})
                    </TabsTrigger>
                    <TabsTrigger value="reading">
                      Reading ({examData.readingQuestions.length})
                    </TabsTrigger>
                    <TabsTrigger value="writing">
                      Writing ({examData.writingQuestions.length})
                    </TabsTrigger>
                    <TabsTrigger value="speaking">
                      Speaking ({examData.speakingQuestions.length})
                    </TabsTrigger>
                  </TabsList>

                  {(["listening", "reading", "writing", "speaking"] as const).map(
                    (section) => (
                      <TabsContent key={section} value={section}>
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <Input
                              placeholder="Search questions..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className="flex-1"
                            />
                          </div>

                          <div className="space-y-2 max-h-96 overflow-y-auto">
                            {filteredQuestions.length === 0 ? (
                              <div className="text-center py-8 text-muted-foreground">
                                No questions available. Create questions first.
                              </div>
                            ) : (
                              filteredQuestions.map((question) => {
                                const isSelected = selectedQuestions.includes(
                                  question.id
                                );
                                return (
                                  <Card
                                    key={question.id}
                                    className={`cursor-pointer transition-colors ${
                                      isSelected
                                        ? "border-green-500 bg-green-50"
                                        : "hover:border-gray-300"
                                    }`}
                                    onClick={() => toggleQuestion(question.id)}
                                  >
                                    <CardContent className="pt-4">
                                      <div className="flex items-start gap-3">
                                        <Checkbox
                                          checked={isSelected}
                                          onCheckedChange={() =>
                                            toggleQuestion(question.id)
                                          }
                                        />
                                        <div className="flex-1">
                                          <div className="flex items-center gap-2 mb-2">
                                            <Badge variant="outline">
                                              {question.difficulty}
                                            </Badge>
                                            <Badge variant="outline">
                                              {question.questionType}
                                            </Badge>
                                          </div>
                                          <p className="text-sm font-medium">
                                            {question.content?.prompt ||
                                              question.content?.question ||
                                              "No prompt"}
                                          </p>
                                        </div>
                                        {isSelected && (
                                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                                        )}
                                      </div>
                                    </CardContent>
                                  </Card>
                                );
                              })
                            )}
                          </div>
                        </div>
                      </TabsContent>
                    )
                  )}
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockExamBuilder;
