
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Headphones, BookOpen, PenTool, MessageSquare } from "lucide-react";
import { useTestType } from '@/context/TestTypeContext';

const TestTypeSelector = () => {
    const { selectTestType } = useTestType();

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-12">
                <div className="inline-block bg-gradient-to-r from-blue-600 to-green-600 rounded-lg p-3 mb-4">
                    <Brain className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Welcome to CELPIP AI</h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Your personal AI-powered coach to ace the CELPIP test.
                    Please select your test type to begin.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
                <Card className="hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                    <CardHeader>
                        <CardTitle className="text-2xl">CELPIP - General Test</CardTitle>
                        <CardDescription>
                            Assesses functional Listening, Reading, Writing, and Speaking skills. This is the main test for permanent residency and professional designations.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                           <span className="flex items-center text-sm p-2 bg-blue-100 text-blue-800 rounded-md"><Headphones className="w-4 h-4 mr-1.5"/> Listening</span>
                           <span className="flex items-center text-sm p-2 bg-purple-100 text-purple-800 rounded-md"><BookOpen className="w-4 h-4 mr-1.5"/> Reading</span>
                           <span className="flex items-center text-sm p-2 bg-orange-100 text-orange-800 rounded-md"><PenTool className="w-4 h-4 mr-1.5"/> Writing</span>
                           <span className="flex items-center text-sm p-2 bg-green-100 text-green-800 rounded-md"><MessageSquare className="w-4 h-4 mr-1.5"/> Speaking</span>
                        </div>
                        <Button className="w-full mt-4" size="lg" onClick={() => selectTestType('general')}>
                            Start General Test Practice
                        </Button>
                    </CardContent>
                </Card>

                <Card className="hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                    <CardHeader>
                        <CardTitle className="text-2xl">CELPIP - General LS Test</CardTitle>
                        <CardDescription>
                            Assesses functional Listening and Speaking skills. Used for citizenship applications.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                             <span className="flex items-center text-sm p-2 bg-blue-100 text-blue-800 rounded-md"><Headphones className="w-4 h-4 mr-1.5"/> Listening</span>
                             <span className="flex items-center text-sm p-2 bg-green-100 text-green-800 rounded-md"><MessageSquare className="w-4 h-4 mr-1.5"/> Speaking</span>
                        </div>
                        <Button className="w-full mt-4" size="lg" onClick={() => selectTestType('general-ls')}>
                            Start General LS Test Practice
                        </Button>
                    </CardContent>
                </Card>
            </div>
             <p className="text-xs text-muted-foreground mt-8">You can change this choice later in the header menu.</p>
        </div>
    );
};

export default TestTypeSelector;
