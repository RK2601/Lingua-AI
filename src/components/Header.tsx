import { useState } from "react";
import { toast } from "sonner";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Brain, Menu, X, User, ChevronDown } from "lucide-react";
import GoalSettingDialog from "./GoalSettingDialog";
import ReminderNotifications from "./ReminderNotifications";
import { useTestType } from "@/context/TestTypeContext";
import { updateMe } from "@/lib/api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { testType, clearTestType } = useTestType();

  const getTestTypeName = () => {
    if (testType === 'general') return "General Test";
    if (testType === 'general-ls') return "General LS Test";
    return "";
  }

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Practice", href: "/practice" },
    { name: "Mock Tests", href: "/mock-tests" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Podcasts", href: "/podcasts" },
    { name: "Tips & Tricks", href: "/tips-and-tricks" },
    { name: "Vocabulary", href: "/vocabulary-builder" },
    { name: "Community", href: "/community" },
  ];

  const isActive = (href: string) => location.pathname === href;

  const handleGoalSet = async (goalData: {
    currentLevel: string;
    targetBand: number;
    testDate: string;
    dailyHours: number;
    primaryGoal: string;
    weakAreas: string[];
  }) => {
    try {
      await updateMe({
        profile: {
          testType: testType ?? undefined,
          targetScore: goalData.targetBand,
          testDate: goalData.testDate,
          studyHoursPerWeek: Math.round(goalData.dailyHours * 7),
          currentLevel: goalData.currentLevel,
        },
      });
      localStorage.setItem(
        "studyGoal",
        JSON.stringify({
          primaryGoal: goalData.primaryGoal,
          weakAreas: goalData.weakAreas,
          dailyHours: goalData.dailyHours,
        })
      );
      toast.success("Study plan saved.");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-lg p-2">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              CELPIP AI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(item.href)
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Test Type Selector */}
            {testType && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="hidden md:flex">
                    <span>{getTestTypeName()}</span>
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>CELPIP Test Type</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={clearTestType}>
                    Change Test Type
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* Reminder Notifications */}
            <ReminderNotifications userId="demo-user" />
            
            {/* Goal Setting */}
            <GoalSettingDialog onGoalSet={handleGoalSet} />
            
            {/* Login Button */}
            <Button variant="outline" asChild className="hidden md:flex">
              <Link to="/login">
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Link>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium px-3 py-2 rounded transition-colors ${
                    isActive(item.href)
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              {testType && (
                <div className="border-t pt-3 mt-2">
                   <button
                    onClick={() => {
                      clearTestType();
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left text-sm font-medium px-3 py-2 rounded hover:bg-muted"
                  >
                    Change Test Type ({getTestTypeName()})
                  </button>
                </div>
              )}
              <Link
                to="/login"
                className="text-sm font-medium px-3 py-2 rounded hover:bg-muted flex items-center"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
