import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Sparkles, Target, Award, Globe, BookOpen, PenTool, MessageSquare, Headphones, User, Menu, X, Zap, Users, BarChart3, Shield } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: statsData } = useQuery({
    queryKey: ["public-stats"],
    queryFn: () => apiFetch<{ users: number; testsCompleted: number; avgImprovement: number }>("/stats"),
    staleTime: 1000 * 60 * 10,
  });

  const features = [
    { icon: Brain, name: "AI Coaching", angle: 0 },
    { icon: Target, name: "Personalized Learning", angle: 60 },
    { icon: BarChart3, name: "Progress Tracking", angle: 120 },
    { icon: Users, name: "Community Support", angle: 180 },
    { icon: Shield, name: "Guaranteed Results", angle: 240 },
    { icon: Zap, name: "Real-time Feedback", angle: 300 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-32 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <header className="relative z-20 w-full border-b border-white/10 bg-white/5 backdrop-blur supports-[backdrop-filter]:bg-white/5">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-400 to-purple-400 rounded-full p-2">
                <Brain className="w-6 h-6 text-white animate-pulse" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                LinguaAI Hub
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-blue-100 hover:text-white transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-blue-100 hover:text-white transition-colors">
                About
              </Link>
              <Link to="/pricing" className="text-blue-100 hover:text-white transition-colors">
                Pricing
              </Link>
              <Link to="/contact" className="text-blue-100 hover:text-white transition-colors">
                Contact
              </Link>
            </nav>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" className="text-blue-100 hover:text-white hover:bg-white/10" asChild>
                <Link to="/login">Sign In</Link>
              </Button>
              <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600" asChild>
                <Link to="/login">
                  <User className="w-4 h-4 mr-2" />
                  Sign Up
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-blue-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-white/10">
              <div className="flex flex-col space-y-3">
                <Link
                  to="/"
                  className="text-blue-100 hover:text-white transition-colors px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  className="text-blue-100 hover:text-white transition-colors px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/pricing"
                  className="text-blue-100 hover:text-white transition-colors px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Pricing
                </Link>
                <Link
                  to="/contact"
                  className="text-blue-100 hover:text-white transition-colors px-3 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </Link>
                <div className="border-t border-white/10 pt-3 mt-2 flex flex-col space-y-2">
                  <Button variant="ghost" className="text-blue-100 hover:text-white hover:bg-white/10 w-fit" asChild>
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      Sign In
                    </Link>
                  </Button>
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 w-fit" asChild>
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      <User className="w-4 h-4 mr-2" />
                      Sign Up
                    </Link>
                  </Button>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        {/* Main Content */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-blue-400 to-purple-400 rounded-full p-4 mb-6">
            <Brain className="w-16 h-16 text-white animate-pulse" />
          </div>
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            LinguaAI Hub
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-4 max-w-4xl mx-auto">
            Your Ultimate AI-Powered Language Test Preparation Platform
          </p>
          <p className="text-lg text-blue-200 max-w-3xl mx-auto mb-8">
            Master CELPIP & IELTS with cutting-edge AI technology. Guaranteed success with personalized coaching, 
            real-time feedback, and adaptive learning algorithms.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-blue-300">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              <span>Personalized</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Guaranteed Results</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white/10 border border-white/20 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-white">
              {(statsData?.users ?? 0).toLocaleString()}
            </div>
            <div className="text-sm text-blue-200">Registered Learners</div>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-white">
              {(statsData?.testsCompleted ?? 0).toLocaleString()}
            </div>
            <div className="text-sm text-blue-200">Tests Completed</div>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-white">
              {(statsData?.avgImprovement ?? 0).toFixed(1)}
            </div>
            <div className="text-sm text-blue-200">Average Band Improvement</div>
          </div>
        </div>

        {/* Test Selection Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl w-full">
          {/* CELPIP AI Section */}
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-block bg-gradient-to-r from-green-500 to-blue-500 rounded-lg p-3 mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">CELPIP AI</h2>
              <p className="text-blue-200">Master Canadian English Language Proficiency Test</p>
            </div>
            
            <div className="grid gap-4">
              <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-green-400" />
                    General Test
                  </CardTitle>
                  <CardDescription className="text-blue-200">
                    For permanent residency applications, professional designations, and employment purposes
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="flex items-center text-xs p-2 bg-blue-500/30 text-blue-200 rounded-md">
                      <Headphones className="w-3 h-3 mr-1.5"/> Listening
                    </span>
                    <span className="flex items-center text-xs p-2 bg-purple-500/30 text-purple-200 rounded-md">
                      <BookOpen className="w-3 h-3 mr-1.5"/> Reading
                    </span>
                    <span className="flex items-center text-xs p-2 bg-orange-500/30 text-orange-200 rounded-md">
                      <PenTool className="w-3 h-3 mr-1.5"/> Writing
                    </span>
                    <span className="flex items-center text-xs p-2 bg-green-500/30 text-green-200 rounded-md">
                      <MessageSquare className="w-3 h-3 mr-1.5"/> Speaking
                    </span>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600" size="lg" asChild>
                    <Link to="/celpip-general">Start AI Training</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-blue-400" />
                    General LS Test
                  </CardTitle>
                  <CardDescription className="text-blue-200">
                    For Canadian citizenship applications and professional requirements
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="flex items-center text-xs p-2 bg-blue-500/30 text-blue-200 rounded-md">
                      <Headphones className="w-3 h-3 mr-1.5"/> Listening
                    </span>
                    <span className="flex items-center text-xs p-2 bg-green-500/30 text-green-200 rounded-md">
                      <MessageSquare className="w-3 h-3 mr-1.5"/> Speaking
                    </span>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600" size="lg" asChild>
                    <Link to="/celpip-general-ls">Start AI Training</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* IELTS AI Section */}
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-block bg-gradient-to-r from-red-500 to-orange-500 rounded-lg p-3 mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">IELTS AI</h2>
              <p className="text-blue-200">Master International English Language Testing System</p>
            </div>
            
            <div className="grid gap-4">
              <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-red-400" />
                    Academic Test
                  </CardTitle>
                  <CardDescription className="text-blue-200">
                    For higher education applications (university or college admission)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="flex items-center text-xs p-2 bg-blue-500/30 text-blue-200 rounded-md">
                      <Headphones className="w-3 h-3 mr-1.5"/> Listening
                    </span>
                    <span className="flex items-center text-xs p-2 bg-purple-500/30 text-purple-200 rounded-md">
                      <BookOpen className="w-3 h-3 mr-1.5"/> Reading
                    </span>
                    <span className="flex items-center text-xs p-2 bg-orange-500/30 text-orange-200 rounded-md">
                      <PenTool className="w-3 h-3 mr-1.5"/> Writing
                    </span>
                    <span className="flex items-center text-xs p-2 bg-green-500/30 text-green-200 rounded-md">
                      <MessageSquare className="w-3 h-3 mr-1.5"/> Speaking
                    </span>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600" size="lg" asChild>
                    <Link to="/ielts-academic">Start AI Training</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-orange-400" />
                    General Training
                  </CardTitle>
                  <CardDescription className="text-blue-200">
                    For immigration (Canadian PR, UK Skilled Worker visa)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="flex items-center text-xs p-2 bg-blue-500/30 text-blue-200 rounded-md">
                      <Headphones className="w-3 h-3 mr-1.5"/> Listening
                    </span>
                    <span className="flex items-center text-xs p-2 bg-purple-500/30 text-purple-200 rounded-md">
                      <BookOpen className="w-3 h-3 mr-1.5"/> Reading
                    </span>
                    <span className="flex items-center text-xs p-2 bg-orange-500/30 text-orange-200 rounded-md">
                      <PenTool className="w-3 h-3 mr-1.5"/> Writing
                    </span>
                    <span className="flex items-center text-xs p-2 bg-green-500/30 text-green-200 rounded-md">
                      <MessageSquare className="w-3 h-3 mr-1.5"/> Speaking
                    </span>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600" size="lg" asChild>
                    <Link to="/ielts-general">Start AI Training</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Features Section */}
      <div className="relative z-10 py-24 px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powered by Advanced AI Technology
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Experience the future of language learning with our cutting-edge features
          </p>
        </div>

        {/* Animated Features Circle */}
        <div className="relative flex items-center justify-center h-96 max-w-4xl mx-auto">
          {/* Central Hub */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl">
              <div className="w-24 h-24 bg-white/10 backdrop-blur rounded-full flex flex-col items-center justify-center">
                <Brain className="w-8 h-8 text-white mb-1" />
                <span className="text-xs text-white font-bold">LinguaAI</span>
                <span className="text-xs text-white/80">Hub</span>
              </div>
            </div>
          </div>

          {/* Rotating Arrows and Fixed Features */}
          <div className="absolute inset-0 animate-spin" style={{ animationDuration: '8s', animationDirection: 'normal' }}>
            {features.map((feature, index) => {
              const radius = 180;
              const x = Math.cos((feature.angle * Math.PI) / 180) * radius;
              const y = Math.sin((feature.angle * Math.PI) / 180) * radius;
              
              return (
                <div key={index}>
                  {/* Connection Lines - Rotating with the container */}
                  <div 
                    className="absolute top-1/2 left-1/2 origin-left h-0.5 bg-gradient-to-r from-blue-400/80 via-purple-400/60 to-blue-300/40 animate-pulse"
                    style={{
                      width: `${radius}px`,
                      transform: `translate(-1px, -1px) rotate(${feature.angle}deg)`,
                      transformOrigin: '0 50%',
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Fixed Feature Circles */}
          {features.map((feature, index) => {
            const radius = 180;
            const x = Math.cos((feature.angle * Math.PI) / 180) * radius;
            const y = Math.sin((feature.angle * Math.PI) / 180) * radius;
            
            return (
              <div
                key={`feature-${index}`}
                className="absolute"
                style={{
                  transform: `translate(calc(50% + ${x}px - 40px), calc(50% + ${y}px - 40px))`,
                }}
              >
                <div className="w-20 h-20 bg-white/10 backdrop-blur border border-white/20 rounded-full flex flex-col items-center justify-center hover:bg-white/20 transition-all duration-300 hover:scale-110">
                  <feature.icon className="w-6 h-6 text-blue-300 mb-1" />
                  <span className="text-xs text-white font-medium text-center leading-tight">
                    {feature.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-16 border-t border-white/10 bg-white/5 backdrop-blur">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-blue-400 to-purple-400 rounded-full p-2">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  LinguaAI Hub
                </span>
              </div>
              <p className="text-blue-200 text-sm">
                Your ultimate AI-powered language test preparation platform. Guaranteed success with cutting-edge technology.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="text-blue-200 hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/pricing" className="text-blue-200 hover:text-white transition-colors">Pricing</Link></li>
                <li><Link to="/contact" className="text-blue-200 hover:text-white transition-colors">Contact</Link></li>
                <li><Link to="/faq" className="text-blue-200 hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>

            {/* Tests */}
            <div>
              <h3 className="text-white font-semibold mb-4">Test Preparation</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/celpip-general" className="text-blue-200 hover:text-white transition-colors">CELPIP General</Link></li>
                <li><Link to="/celpip-general-ls" className="text-blue-200 hover:text-white transition-colors">CELPIP General LS</Link></li>
                <li><Link to="/ielts-academic" className="text-blue-200 hover:text-white transition-colors">IELTS Academic</Link></li>
                <li><Link to="/ielts-general" className="text-blue-200 hover:text-white transition-colors">IELTS General</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/help" className="text-blue-200 hover:text-white transition-colors">Help Center</Link></li>
                <li><Link to="/community" className="text-blue-200 hover:text-white transition-colors">Community</Link></li>
                <li><Link to="/legal/privacy" className="text-blue-200 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/legal/terms" className="text-blue-200 hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link to="/legal/refund" className="text-blue-200 hover:text-white transition-colors">Refund Policy</Link></li>
                <li><Link to="/legal/cookie" className="text-blue-200 hover:text-white transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-blue-300 text-sm">
              © 2024 LinguaAI Hub. All rights reserved.
            </p>
            <p className="text-blue-300 text-sm mt-4 md:mt-0">
              Powered by Advanced AI Technology
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
