
import React from 'react'
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CelpipGeneral from "./pages/CelpipGeneral";
import CelpipGeneralLS from "./pages/CelpipGeneralLS";
import IeltsAcademic from "./pages/IeltsAcademic";
import IeltsGeneral from "./pages/IeltsGeneral";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Test from "./pages/Test";
import Podcasts from "./pages/Podcasts";
import TipsAndTricks from "./pages/TipsAndTricks";
import VocabularyBuilder from "./pages/VocabularyBuilder";
import Community from "./pages/Community";
import NotFound from "./pages/NotFound";
import Practice from "./pages/Practice";
import TaskPractice from "./pages/TaskPractice";
import TaskResults from "./pages/TaskResults";
import MockTests from "./pages/MockTests";
import FullLengthTest from "./pages/FullLengthTest";
import SpeakingCoach from "./pages/SpeakingCoach";
import TestResultDetails from "./pages/TestResultDetails";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Refund from "./pages/Refund";
import Cookie from "./pages/Cookie";
import Faq from "./pages/Faq";
import Help from "./pages/Help";
import ContentManagement from "./pages/admin/ContentManagement";
import QuestionBank from "./pages/admin/QuestionBank";
import MockExamBuilder from "./pages/admin/MockExamBuilder";
import CourseWizard from "./pages/admin/CourseWizard";
import { TestTypeProvider } from './context/TestTypeContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <React.Fragment>
      <QueryClientProvider client={queryClient}>
        <TestTypeProvider>
          <TooltipProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/celpip-general" element={<CelpipGeneral />} />
                <Route path="/celpip-general-ls" element={<CelpipGeneralLS />} />
                <Route path="/ielts-academic" element={<IeltsAcademic />} />
                <Route path="/ielts-general" element={<IeltsGeneral />} />
                <Route path="/home" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/about" element={<About />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/help" element={<Help />} />
                <Route path="/legal/terms" element={<Terms />} />
                <Route path="/legal/privacy" element={<Privacy />} />
                <Route path="/legal/refund" element={<Refund />} />
                <Route path="/legal/cookie" element={<Cookie />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/test" element={<Test />} />
                <Route path="/practice" element={<Practice />} />
                <Route path="/practice/:section/task/:taskId" element={<TaskPractice />} />
                <Route path="/practice/results" element={<TaskResults />} />
                <Route path="/test/results/:resultId" element={<TestResultDetails />} />
                <Route path="/mock-tests" element={<MockTests />} />
                <Route path="/test/full-length/:testId" element={<FullLengthTest />} />
                <Route path="/speaking-coach" element={<SpeakingCoach />} />
                <Route path="/podcasts" element={<Podcasts />} />
                <Route path="/tips-and-tricks" element={<TipsAndTricks />} />
                <Route path="/vocabulary-builder" element={<VocabularyBuilder />} />
                <Route path="/community" element={<Community />} />
                <Route path="/admin/content" element={<ContentManagement />} />
                <Route path="/admin/questions" element={<QuestionBank />} />
                <Route path="/admin/mock-exams/builder" element={<MockExamBuilder />} />
                <Route path="/admin/courses/wizard" element={<CourseWizard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
            <Toaster />
            <Sonner />
          </TooltipProvider>
        </TestTypeProvider>
      </QueryClientProvider>
    </React.Fragment>
  );
}

export default App;
