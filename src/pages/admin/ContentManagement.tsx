import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Download, Sparkles, FileText, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import Header from "@/components/Header";
import { useMutation } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

const ContentManagement = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importResults, setImportResults] = useState<any>(null);

  const downloadTemplateMutation = useMutation({
    mutationFn: async (type: string) => {
      const baseUrl = import.meta.env.VITE_API_BASE_URL ?? "";
      const token = localStorage.getItem("authToken") ?? "";
      const response = await fetch(`${baseUrl}/api/v1/admin/import/template?type=${type}`, {
        headers: {
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      if (!response.ok) throw new Error("Failed to download template");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `question-import-template-${type}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    },
    onSuccess: () => {
      toast.success("Template downloaded successfully!");
    },
    onError: (error: Error) => {
      toast.error(`Failed to download template: ${error.message}`);
    },
  });

  const importQuestionsMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      return apiFetch<{
        message: string;
        results: {
          total: number;
          success: number;
          errors: Array<{ row: number; error: string }>;
          created: string[];
        };
      }>("/admin/import/questions", {
        method: "POST",
        body: formData,
        headers: {}, // Let browser set Content-Type for FormData
      });
    },
    onSuccess: (data) => {
      setImportResults(data.results);
      toast.success(data.message);
    },
    onError: (error: Error) => {
      toast.error(`Import failed: ${error.message}`);
    },
  });

  const generateQuestionsMutation = useMutation({
    mutationFn: async (params: {
      questionType: string;
      count: number;
      difficulty?: string;
      topics?: string[];
    }) => {
      return apiFetch<{
        message: string;
        questions: any[];
      }>("/admin/generate/questions", {
        method: "POST",
        body: JSON.stringify(params),
      });
    },
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error: Error) => {
      toast.error(`Generation failed: ${error.message}`);
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.name.endsWith(".csv")) {
        toast.error("Please select a CSV file");
        return;
      }
      setSelectedFile(file);
      setImportResults(null);
    }
  };

  const handleImport = () => {
    if (!selectedFile) {
      toast.error("Please select a file first");
      return;
    }
    importQuestionsMutation.mutate(selectedFile);
  };

  const handleGenerate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const questionType = formData.get("questionType") as string;
    const count = parseInt(formData.get("count") as string) || 10;
    const difficulty = formData.get("difficulty") as string;
    const topics = (formData.get("topics") as string)
      ?.split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    generateQuestionsMutation.mutate({
      questionType,
      count,
      difficulty: difficulty || undefined,
      topics: topics && topics.length > 0 ? topics : undefined,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Content Management</h1>
          <p className="text-muted-foreground">
            Create and manage questions, mock exams, and course content
          </p>
        </div>

        <Tabs defaultValue="bulk-import" className="space-y-6">
          <TabsList>
            <TabsTrigger value="bulk-import">Bulk Import</TabsTrigger>
            <TabsTrigger value="ai-generate">AI Generation</TabsTrigger>
          </TabsList>

          <TabsContent value="bulk-import" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Bulk Import Questions
                </CardTitle>
                <CardDescription>
                  Import multiple questions from a CSV file
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Step 1: Download Template</Label>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => downloadTemplateMutation.mutate("listening")}
                      disabled={downloadTemplateMutation.isPending}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Listening Template
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => downloadTemplateMutation.mutate("reading")}
                      disabled={downloadTemplateMutation.isPending}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Reading Template
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => downloadTemplateMutation.mutate("writing")}
                      disabled={downloadTemplateMutation.isPending}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Writing Template
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => downloadTemplateMutation.mutate("speaking")}
                      disabled={downloadTemplateMutation.isPending}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Speaking Template
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Step 2: Upload CSV File</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      type="file"
                      accept=".csv"
                      onChange={handleFileSelect}
                      className="max-w-sm"
                    />
                    {selectedFile && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileText className="w-4 h-4" />
                        {selectedFile.name}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Step 3: Import Questions</Label>
                  <Button
                    onClick={handleImport}
                    disabled={!selectedFile || importQuestionsMutation.isPending}
                  >
                    {importQuestionsMutation.isPending ? (
                      "Importing..."
                    ) : (
                      <>
                        <Upload className="w-4 h-4 mr-2" />
                        Import Questions
                      </>
                    )}
                  </Button>
                </div>

                {importResults && (
                  <Card className="bg-muted">
                    <CardHeader>
                      <CardTitle className="text-lg">Import Results</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-medium">
                          Successfully imported: {importResults.success} of {importResults.total}
                        </span>
                      </div>
                      {importResults.errors.length > 0 && (
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="w-5 h-5 text-red-600" />
                            <span className="font-medium">
                              Errors: {importResults.errors.length}
                            </span>
                          </div>
                          <div className="max-h-48 overflow-y-auto space-y-1">
                            {importResults.errors.map((error: any, idx: number) => (
                              <div key={idx} className="text-sm text-muted-foreground">
                                Row {error.row}: {error.error}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-generate" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  AI Question Generator
                </CardTitle>
                <CardDescription>
                  Generate questions automatically using AI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGenerate} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="questionType">Question Type</Label>
                    <Select name="questionType" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select question type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="listening">Listening</SelectItem>
                        <SelectItem value="reading">Reading</SelectItem>
                        <SelectItem value="writing">Writing</SelectItem>
                        <SelectItem value="speaking">Speaking</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="count">Number of Questions</Label>
                    <Input
                      type="number"
                      name="count"
                      min="1"
                      max="50"
                      defaultValue="10"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="difficulty">Difficulty</Label>
                    <Select name="difficulty">
                      <SelectTrigger>
                        <SelectValue placeholder="Select difficulty (optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="easy">Easy</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="topics">Topics/Themes (comma-separated, optional)</Label>
                    <Input
                      type="text"
                      name="topics"
                      placeholder="workplace, email writing, professional communication"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={generateQuestionsMutation.isPending}
                    className="w-full"
                  >
                    {generateQuestionsMutation.isPending ? (
                      "Generating..."
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate Questions
                      </>
                    )}
                  </Button>
                </form>

                {generateQuestionsMutation.isSuccess && (
                  <Card className="mt-4 bg-green-50">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-medium">
                          {generateQuestionsMutation.data?.message}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Questions have been created as drafts. Review them in the question bank
                        before publishing.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ContentManagement;
