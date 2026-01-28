const baseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

const getAuthToken = () => {
  try {
    return localStorage.getItem("authToken") ?? "";
  } catch {
    return "";
  }
};

export const apiFetch = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const token = getAuthToken();
  
  // Don't set Content-Type for FormData - browser will set it with boundary
  const isFormData = options?.body instanceof FormData;
  const headers: HeadersInit = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options?.headers ?? {}),
  };
  
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${baseUrl}/api/v1${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const message = payload.error || payload.message || "Request failed";
    throw new Error(message);
  }

  return response.json();
};

export type MockExamSummary = {
  id: string;
  title: string;
  description?: string | null;
  testType: string;
  difficulty?: string | null;
  duration: number;
  questionsCount: {
    listening: number;
    reading: number;
    writing: number;
    speaking: number;
  };
};

export type CommunityPostSummary = {
  id: string;
  author: {
    id: string;
    name: string;
    avatar?: string | null;
  };
  title?: string | null;
  content: string;
  type: string;
  likesCount: number;
  commentsCount: number;
  createdAt: string;
};

export const getMockExams = () =>
  apiFetch<{ exams: MockExamSummary[] }>("/mock-exams");

export const getCommunityPosts = (params?: { type?: string; limit?: number; offset?: number }) => {
  const searchParams = new URLSearchParams();
  if (params?.type) searchParams.set("type", params.type);
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));
  const query = searchParams.toString();
  return apiFetch<{ posts: CommunityPostSummary[]; total: number }>(
    `/community/posts${query ? `?${query}` : ""}`
  );
};

export const createCommunityPost = (payload: {
  title?: string;
  content: string;
  type: string;
  images?: string[];
}) =>
  apiFetch<{ id: string }>("/community/posts", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const likeCommunityPost = (postId: string) =>
  apiFetch<{ liked: boolean }>(`/community/posts/${postId}/like`, {
    method: "POST",
  });

export type UserStats = {
  overall: {
    testsCompleted: number;
    avgScore: number;
    improvement: number;
    studyHours: number;
    streak: number;
  };
  bySection: {
    listening: { avgScore: number; testsCompleted: number };
    reading: { avgScore: number; testsCompleted: number };
    writing: { avgScore: number; testsCompleted: number };
    speaking: { avgScore: number; testsCompleted: number };
  };
  recentTests: Array<{
    id: string;
    testType: string;
    overallScore: number | null;
    completedAt: string;
  }>;
  weakAreas: string[];
  strengths: string[];
};

export type UserProgressPoint = {
  date: string;
  listening: number | null;
  reading: number | null;
  writing: number | null;
  speaking: number | null;
  overall: number | null;
};

export type UserProgress = {
  scoreHistory: UserProgressPoint[];
  improvements: Array<{ section: string; change: number }>;
};

export const getUserStats = () => apiFetch<UserStats>("/users/me/stats");
export const getUserProgress = () => apiFetch<UserProgress>("/users/me/progress");

export type UserProfile = {
  testType?: string | null;
  targetScore?: number | null;
  testDate?: string | null;
  studyHoursPerWeek?: number | null;
  currentLevel?: string | null;
  totalStudyHours?: number | null;
  studyStreakDays?: number | null;
};

export type UserMe = {
  id: string;
  email: string;
  fullName: string;
  avatar?: string | null;
  profile?: UserProfile | null;
};

export const getMe = () => apiFetch<UserMe>("/users/me");

export const updateMe = (payload: {
  fullName?: string;
  avatar?: string;
  profile?: {
    testType?: string;
    targetScore?: number;
    testDate?: string;
    studyHoursPerWeek?: number;
    currentLevel?: string;
  };
}) =>
  apiFetch<{ message: string; user: UserMe }>("/users/me", {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export type TestHistoryItem = {
  id: string;
  testType: string;
  overallScore: number | null;
  completedAt: string;
};

export const getTestHistory = () =>
  apiFetch<{ results: TestHistoryItem[]; total: number }>("/tests/history");

export type TestResultDetail = {
  id: string;
  attemptId: string;
  scores: {
    overall: number | null;
    listening: number | null;
    reading: number | null;
    writing: number | null;
    speaking: number | null;
  };
  detailedScores?: Record<string, unknown> | null;
  feedback?: Record<string, unknown> | null;
  completedAt: string;
};

export const getTestResult = (resultId: string) =>
  apiFetch<TestResultDetail>(`/tests/results/${resultId}`);

export const startTestAttempt = (payload: {
  testType: "mock_exam" | "practice" | "component";
  mockExamId?: string;
  section?: string;
}) =>
  apiFetch<{ attemptId: string; questions: any[] }>(`/tests/start`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const submitTestAttempt = (payload: {
  attemptId: string;
  answers: Record<string, any>;
}) =>
  apiFetch<{ resultId: string; processing: boolean }>(`/tests/submit`, {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const saveTestResultFeedback = (
  resultId: string,
  payload: {
    aiFeedback?: Record<string, unknown>;
    detailedScores?: Record<string, unknown>;
    scores?: {
      overall?: number;
      listening?: number;
      reading?: number;
      writing?: number;
      speaking?: number;
    };
  }
) =>
  apiFetch<{ saved: boolean }>(`/tests/results/${resultId}/feedback`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
