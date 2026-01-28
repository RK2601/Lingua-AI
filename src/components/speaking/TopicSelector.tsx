
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { CELPIPTask } from "../../data/celpipTasks";

interface TopicSelectorProps {
  topics: CELPIPTask[];
  onSelectTopic: (topic: CELPIPTask) => void;
}

const TopicSelector = ({ topics, onSelectTopic }: TopicSelectorProps) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">CELPIP Speaking Practice</h2>
        <p className="text-muted-foreground">Select a task to start your AI-powered speaking practice with exact CELPIP timing</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <Card key={topic.id} className="hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => onSelectTopic(topic)}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg group-hover:text-purple-600 transition-colors">
                    {topic.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-2">{topic.description}</p>
                  <div className="flex items-center space-x-4 mt-3 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Prep: {formatTime(topic.prepTime)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Response: {formatTime(topic.responseTime)}</span>
                    </div>
                  </div>
                </div>
                <Badge variant="outline" className={topic.type === 'Practice' ? 'border-green-500 text-green-600' : 'border-blue-500 text-blue-600'}>
                  {topic.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
                Start CELPIP Practice
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TopicSelector;
