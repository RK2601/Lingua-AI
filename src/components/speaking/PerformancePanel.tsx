
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Target, Trophy, CheckCircle, AlertCircle } from "lucide-react";
import { EvaluationResult } from "../../services/aiEvaluator";
import { ConversationMessage } from "./ConversationMessage";

interface PerformancePanelProps {
  conversation: ConversationMessage[];
  sessionTime: number;
  formatTime: (seconds: number) => string;
  onChangeTopic: () => void;
}

const PerformancePanel = ({ conversation, sessionTime, formatTime, onChangeTopic }: PerformancePanelProps) => {
  const getAverageScore = () => {
    const userMessages = conversation.filter(msg => msg.speaker === 'user' && msg.evaluation);
    if (userMessages.length === 0) return 0;
    
    const totalScore = userMessages.reduce((sum, msg) => {
      return sum + msg.evaluation!.overallScore;
    }, 0);
    
    return Math.round((totalScore / userMessages.length) * 10) / 10;
  };

  const getLatestEvaluation = () => {
    const userMessages = conversation.filter(msg => msg.speaker === 'user' && msg.evaluation);
    return userMessages.length > 0 ? userMessages[userMessages.length - 1].evaluation : null;
  };

  const latestEvaluation = getLatestEvaluation();

  return (
    <div className="space-y-6">
      {/* Real-time Evaluation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5" />
            <span>Performance</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {latestEvaluation ? (
            <>
              {Object.entries(latestEvaluation.criteria).map(([skill, score]) => {
                if (skill === 'pronunciation' && score === 0) return null;
                return (
                  <div key={skill}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="capitalize">{skill}</span>
                      <span>{score.toFixed(1)}/10</span>
                    </div>
                    <Progress value={score * 10} className="h-2" />
                  </div>
                );
              })}
              <Separator />
              <div className="text-sm">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <strong>Strengths:</strong>
                </div>
                <ul className="list-disc list-inside space-y-1 ml-6">
                  {latestEvaluation.strengths.map((strength, idx) => (
                    <li key={idx} className="text-xs text-green-700">{strength}</li>
                  ))}
                </ul>
                
                {latestEvaluation.improvements.length > 0 && (
                  <>
                    <div className="flex items-center space-x-2 mb-2 mt-3">
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                      <strong>Areas to Improve:</strong>
                    </div>
                    <ul className="list-disc list-inside space-y-1 ml-6">
                      {latestEvaluation.improvements.map((improvement, idx) => (
                        <li key={idx} className="text-xs text-orange-700">{improvement}</li>
                      ))}
                    </ul>
                  </>
                )}
                
                <div className="mt-3 p-2 bg-blue-50 rounded">
                  <strong className="text-sm">Feedback:</strong>
                  <p className="text-xs mt-1 text-blue-800">{latestEvaluation.feedback}</p>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              Start speaking to see your performance metrics
            </p>
          )}
        </CardContent>
      </Card>

      {/* Session Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="w-5 h-5" />
            <span>Session Stats</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm">Speaking Time</span>
            <span className="text-sm font-mono">{formatTime(sessionTime)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">Exchanges</span>
            <span className="text-sm">{Math.floor(conversation.length / 2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">Average Score</span>
            <span className="text-sm">{getAverageScore() > 0 ? `${getAverageScore()}/10` : 'Not yet'}</span>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full" onClick={onChangeTopic}>
            Change Topic
          </Button>
          <Button variant="outline" className="w-full" disabled={getAverageScore() === 0}>
            Get Detailed Report
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PerformancePanel;
