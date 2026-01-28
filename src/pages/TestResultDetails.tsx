import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getTestResult } from "@/lib/api";
import TestReview from "@/components/TestReview";
import { CriterionTabs } from "@/components/evaluation/CriterionTabs";
import { MistakeHighlighter } from "@/components/evaluation/MistakeHighlighter";
import { ImprovedVersion } from "@/components/evaluation/ImprovedVersion";
import { ComprehensiveEvaluationResult } from "@/types/evaluation";
import { CheckCircle, AlertCircle, Lightbulb } from "lucide-react";

const TestResultDetails = () => {
  const { resultId } = useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ["test-result", resultId],
    queryFn: () => getTestResult(resultId ?? ""),
    enabled: Boolean(resultId),
  });

  const reviewData = (() => {
    const feedback: any = data?.feedback;
    if (!feedback || !Array.isArray(feedback.questions)) return null;
    return [
      {
        id: data?.id ?? "",
        testName: feedback.testName ?? "Test Review",
        testType: feedback.testType ?? "full",
        date: data?.completedAt
          ? new Date(data.completedAt).toLocaleDateString()
          : "N/A",
        duration: feedback.duration ?? "N/A",
        overallScore: data?.scores.overall ?? 0,
        sectionScores: feedback.sectionScores ?? [],
        questions: feedback.questions ?? [],
      },
    ];
  })();

  const feedback: any = data?.feedback ?? {};
  const detailedScores: any = data?.detailedScores ?? {};
  const criteria = detailedScores.criteria ?? feedback.criteria ?? null;
  const strengths: string[] = feedback.strengths ?? [];
  const improvements: string[] = feedback.improvements ?? [];
  const tips: string[] = feedback.specificTips ?? feedback.tips ?? [];
  const sectionScores: Array<{ section: string; score: number; maxScore: number }> =
    feedback.sectionScores ?? [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Test Result</CardTitle>
            <CardDescription>Detailed score breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && <div className="text-muted-foreground">Loading result...</div>}
            {error && (
              <div className="text-red-600">
                {(error as Error).message || "Unable to load result."}
              </div>
            )}
            {data && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <Badge>Overall: {data.scores.overall ?? 0}</Badge>
                  <Badge variant="outline">Listening: {data.scores.listening ?? 0}</Badge>
                  <Badge variant="outline">Reading: {data.scores.reading ?? 0}</Badge>
                  <Badge variant="outline">Writing: {data.scores.writing ?? 0}</Badge>
                  <Badge variant="outline">Speaking: {data.scores.speaking ?? 0}</Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  Completed: {new Date(data.completedAt).toLocaleString()}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>View Full Analysis</CardTitle>
            <CardDescription>AI feedback and rubric details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {!data && <div className="text-muted-foreground">No analysis available.</div>}
            {data && (() => {
              // Try to parse comprehensive evaluation result
              const comprehensiveFeedback = feedback as ComprehensiveEvaluationResult | null;
              const hasComprehensiveFeedback = comprehensiveFeedback?.criterionSpecificSuggestions;

              return (
                <>
                  {/* Section Scores */}
                  {sectionScores.length > 0 && (
                    <div>
                      <div className="text-sm font-medium mb-3">Section Scores</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {sectionScores.map((section) => (
                          <div key={section.section} className="rounded-lg border p-3">
                            <div className="flex items-center justify-between">
                              <div className="font-medium capitalize">{section.section}</div>
                              <Badge variant="outline">
                                {section.score}/{section.maxScore}
                              </Badge>
                            </div>
                            <Progress
                              value={Math.min(100, Math.round((section.score / section.maxScore) * 100))}
                              className="h-2 mt-2"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Comprehensive Feedback with Criterion Tabs */}
                  {hasComprehensiveFeedback && comprehensiveFeedback.criterionSpecificSuggestions && (
                    <div>
                      <div className="text-sm font-medium mb-3">Detailed Criterion Analysis</div>
                      <CriterionTabs
                        suggestions={comprehensiveFeedback.criterionSpecificSuggestions}
                        scores={comprehensiveFeedback.scores}
                        isSpeaking={Boolean(comprehensiveFeedback.transcript)}
                      />
                    </div>
                  )}

                  {/* Mistake Highlighting (if original text available) */}
                  {comprehensiveFeedback?.mistakes && comprehensiveFeedback.mistakes.length > 0 && (
                    <div>
                      <div className="text-sm font-medium mb-3">Errors Found</div>
                      <Card>
                        <CardContent className="pt-6">
                          <MistakeHighlighter
                            text={comprehensiveFeedback.transcript || feedback.userAnswer || ""}
                            mistakes={comprehensiveFeedback.mistakes}
                            showCorrections={true}
                          />
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {/* Improved Version */}
                  {comprehensiveFeedback?.improvedVersion && (
                    <ImprovedVersion
                      original={comprehensiveFeedback.transcript || feedback.userAnswer || ""}
                      improved={comprehensiveFeedback.improvedVersion}
                      mistakes={comprehensiveFeedback.mistakes}
                    />
                  )}

                  {/* Overall Assessment */}
                  {comprehensiveFeedback?.overallAssessment && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Overall Assessment</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm leading-relaxed">{comprehensiveFeedback.overallAssessment}</p>
                      </CardContent>
                    </Card>
                  )}

                  {/* Strengths & Weaknesses */}
                  {(strengths.length > 0 || improvements.length > 0) && (
                    <div className="grid md:grid-cols-2 gap-4">
                      {strengths.length > 0 && (
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              Strengths
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {strengths.map((item, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm">
                                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      )}

                      {improvements.length > 0 && (
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                              <AlertCircle className="w-5 h-5 text-orange-600" />
                              Areas for Improvement
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {improvements.map((item, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm">
                                  <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  )}

                  {/* Tips */}
                  {tips.length > 0 && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Lightbulb className="w-5 h-5 text-yellow-600" />
                          Improvement Tips
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {tips.map((item, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <span className="text-yellow-600 mt-1">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}

                  {/* Fallback: Show raw criteria if comprehensive feedback not available */}
                  {!hasComprehensiveFeedback && criteria && (
                    <div>
                      <div className="text-sm font-medium mb-2">Rubric Criteria</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(criteria).map(([key, value]) => (
                          <div key={key} className="rounded-lg border p-3">
                            <div className="flex items-center justify-between">
                              <div className="font-medium capitalize">{key}</div>
                              <Badge variant="outline">{value as number}</Badge>
                            </div>
                            <Progress
                              value={Math.min(100, Math.round(((value as number) / 12) * 100))}
                              className="h-2 mt-2"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Detailed Question Review</CardTitle>
            <CardDescription>Question-level review with tips</CardDescription>
          </CardHeader>
          <CardContent>
            {reviewData ? (
              <TestReview testResults={reviewData} />
            ) : (
              <div className="text-sm text-muted-foreground">
                Detailed question review will appear here once per-question responses are
                available.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TestResultDetails;
