import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter, 
  Edit, 
  Eye, 
  CheckCircle, 
  XCircle,
  MoreVertical,
  Grid,
  List
} from "lucide-react";
import Header from "@/components/Header";
import { apiFetch } from "@/lib/api";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Question {
  id: string;
  section: string;
  questionType: string;
  difficulty: string;
  content: any;
  explanation: string | null;
  isActive: boolean;
  usageCount: number;
  tags: string[];
  createdAt: string;
}

const QuestionBank = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [filters, setFilters] = useState({
    section: "",
    type: "",
    difficulty: "",
    testType: "",
    search: "",
  });
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-questions", filters],
    queryFn: () =>
      apiFetch<{ questions: Question[]; total: number }>("/admin/questions", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }),
  });

  const queryClient = useQueryClient();

  const toggleQuestionStatusMutation = useMutation({
    mutationFn: async ({ id, isActive }: { id: string; isActive: boolean }) => {
      // This would be a PATCH endpoint - for now we'll use a placeholder
      return apiFetch(`/admin/questions/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-questions"] });
      toast.success("Question status updated");
    },
    onError: (error: Error) => {
      toast.error(`Failed to update: ${error.message}`);
    },
  });

  const questions = data?.questions || [];
  const total = data?.total || 0;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "bg-green-100 text-green-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "hard":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getSectionColor = (section: string) => {
    switch (section.toLowerCase()) {
      case "listening":
        return "bg-blue-100 text-blue-700";
      case "reading":
        return "bg-purple-100 text-purple-700";
      case "writing":
        return "bg-green-100 text-green-700";
      case "speaking":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Question Bank</h1>
            <p className="text-muted-foreground">
              Manage and review all questions ({total} total)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
            >
              {viewMode === "grid" ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <Input
                  placeholder="Search questions..."
                  value={filters.search}
                  onChange={(e) =>
                    setFilters({ ...filters, search: e.target.value })
                  }
                  className="w-full"
                />
              </div>
              <Select
                value={filters.section}
                onValueChange={(value) =>
                  setFilters({ ...filters, section: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="All Sections" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Sections</SelectItem>
                  <SelectItem value="listening">Listening</SelectItem>
                  <SelectItem value="reading">Reading</SelectItem>
                  <SelectItem value="writing">Writing</SelectItem>
                  <SelectItem value="speaking">Speaking</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={filters.difficulty}
                onValueChange={(value) =>
                  setFilters({ ...filters, difficulty: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="All Difficulties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Difficulties</SelectItem>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={filters.testType}
                onValueChange={(value) =>
                  setFilters({ ...filters, testType: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="All Test Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Test Types</SelectItem>
                  <SelectItem value="celpip-general">CELPIP General</SelectItem>
                  <SelectItem value="celpip-general-ls">CELPIP General LS</SelectItem>
                  <SelectItem value="ielts-academic">IELTS Academic</SelectItem>
                  <SelectItem value="ielts-general">IELTS General</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                onClick={() =>
                  setFilters({
                    section: "",
                    type: "",
                    difficulty: "",
                    testType: "",
                    search: "",
                  })
                }
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Questions List */}
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">
            Loading questions...
          </div>
        ) : questions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No questions found. Try adjusting your filters or create new questions.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {questions.map((question) => (
              <Card key={question.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className={getSectionColor(question.section)}>
                          {question.section}
                        </Badge>
                        <Badge className={getDifficultyColor(question.difficulty)}>
                          {question.difficulty}
                        </Badge>
                        <Badge variant="outline">{question.questionType}</Badge>
                        {question.isActive ? (
                          <Badge className="bg-green-100 text-green-700">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="outline">
                            <XCircle className="w-3 h-3 mr-1" />
                            Draft
                          </Badge>
                        )}
                        <span className="text-sm text-muted-foreground">
                          Used {question.usageCount} times
                        </span>
                      </div>

                      <div>
                        <p className="font-medium">
                          {question.content?.prompt ||
                            question.content?.question ||
                            "No prompt available"}
                        </p>
                        {question.explanation && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {question.explanation}
                          </p>
                        )}
                      </div>

                      {question.tags && question.tags.length > 0 && (
                        <div className="flex items-center gap-2 flex-wrap">
                          {question.tags.map((tag, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedQuestion(question)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Question Details</DialogTitle>
                            <DialogDescription>
                              Review and edit question information
                            </DialogDescription>
                          </DialogHeader>
                          {selectedQuestion && (
                            <div className="space-y-4">
                              <div>
                                <label className="text-sm font-medium">Section</label>
                                <p className="text-sm">{selectedQuestion.section}</p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">Type</label>
                                <p className="text-sm">{selectedQuestion.questionType}</p>
                              </div>
                              <div>
                                <label className="text-sm font-medium">Content</label>
                                <pre className="text-sm bg-muted p-3 rounded-md overflow-auto">
                                  {JSON.stringify(selectedQuestion.content, null, 2)}
                                </pre>
                              </div>
                              {selectedQuestion.explanation && (
                                <div>
                                  <label className="text-sm font-medium">Explanation</label>
                                  <p className="text-sm">{selectedQuestion.explanation}</p>
                                </div>
                              )}
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              toggleQuestionStatusMutation.mutate({
                                id: question.id,
                                isActive: !question.isActive,
                              })
                            }
                          >
                            {question.isActive ? (
                              <>
                                <XCircle className="w-4 h-4 mr-2" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Activate
                              </>
                            )}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionBank;
