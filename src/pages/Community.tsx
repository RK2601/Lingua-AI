
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Users, 
  MessageSquare, 
  Plus, 
  Search, 
  Trophy, 
  Star,
  Heart,
  MessageCircle,
  Share,
  Play,
  Crown,
  BookOpen
} from "lucide-react";
import Header from "@/components/Header";
import CreatePostDialog from "@/components/community/CreatePostDialog";
import StudyGroupCard from "@/components/community/StudyGroupCard";
import CommunityPost from "@/components/community/CommunityPost";
import LiveQuizCard from "@/components/community/LiveQuizCard";
import { createCommunityPost, getCommunityPosts, likeCommunityPost } from "@/lib/api";

const Community = () => {
  const [activeTab, setActiveTab] = useState("posts");
  const [searchQuery, setSearchQuery] = useState("");
  const queryClient = useQueryClient();

  const { data: postsData, isLoading: postsLoading } = useQuery({
    queryKey: ["community-posts"],
    queryFn: () => getCommunityPosts({ limit: 50 }),
    staleTime: 1000 * 60 * 2,
  });

  const createPost = useMutation({
    mutationFn: createCommunityPost,
    onSuccess: () => {
      toast.success("Post created");
      queryClient.invalidateQueries({ queryKey: ["community-posts"] });
    },
    onError: (error) => {
      toast.error((error as Error).message);
    },
  });

  const likePost = useMutation({
    mutationFn: likeCommunityPost,
    onError: (error) => {
      toast.error((error as Error).message);
    },
  });

  const filteredPosts = useMemo(() => {
    const posts = postsData?.posts ?? [];
    if (!searchQuery.trim()) return posts;
    const query = searchQuery.toLowerCase();
    return posts.filter(
      (post) =>
        post.title?.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.author.name.toLowerCase().includes(query)
    );
  }, [postsData, searchQuery]);

  const studyGroups = [
    {
      id: 1,
      name: "Speaking Practice Squad",
      description: "Daily speaking practice sessions with feedback",
      members: 24,
      isPrivate: false,
      admin: "Sarah Chen",
      tags: ["speaking", "practice"],
      nextSession: "Today 7:00 PM"
    },
    {
      id: 2,
      name: "Writing Workshop",
      description: "Weekly writing challenges and peer reviews",
      members: 18,
      isPrivate: false,
      admin: "David Kim",
      tags: ["writing", "feedback"],
      nextSession: "Wed 6:00 PM"
    },
    {
      id: 3,
      name: "Band 12 Achievers",
      description: "Exclusive group for Band 12 achievers to share advanced tips",
      members: 8,
      isPrivate: true,
      admin: "Expert Coach",
      tags: ["advanced", "band12"],
      nextSession: "Fri 8:00 PM"
    }
  ];

  const liveQuizzes = [
    {
      id: 1,
      title: "CELPIP Vocabulary Challenge",
      description: "Test your vocabulary knowledge with 20 questions",
      participants: 156,
      startTime: "8:00 PM",
      duration: "15 min",
      prize: "Top 3 get study materials",
      difficulty: "Intermediate"
    },
    {
      id: 2,
      title: "Speaking Scenarios Quiz",
      description: "Quick-fire speaking situation responses",
      participants: 89,
      startTime: "Tomorrow 7:30 PM",
      duration: "10 min",
      prize: "Winner gets 1-on-1 coaching session",
      difficulty: "Advanced"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            CELPIP Community
          </h1>
          <p className="text-muted-foreground text-lg">
            Connect, learn, and grow together with fellow CELPIP test takers
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content */}
          <div className="flex-1">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="posts">Posts</TabsTrigger>
                <TabsTrigger value="groups">Study Groups</TabsTrigger>
                <TabsTrigger value="quizzes">Live Quizzes</TabsTrigger>
                <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
              </TabsList>

              <TabsContent value="posts" className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search posts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <CreatePostDialog
                    onSubmit={(payload) =>
                      createPost.mutateAsync({
                        title: payload.title,
                        content: payload.content,
                        type: payload.type,
                      })
                    }
                    isSubmitting={createPost.isPending}
                  />
                </div>

                <div className="space-y-4">
                  {postsLoading && (
                    <Card>
                      <CardContent className="p-6 text-center text-muted-foreground">
                        Loading community posts...
                      </CardContent>
                    </Card>
                  )}
                  {!postsLoading && filteredPosts.length === 0 && (
                    <Card>
                      <CardContent className="p-6 text-center text-muted-foreground">
                        No posts yet. Start the conversation!
                      </CardContent>
                    </Card>
                  )}
                  {filteredPosts.map((post) => (
                    <CommunityPost
                      key={post.id}
                      post={post}
                      onLike={(postId) => likePost.mutate(postId)}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="groups" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-semibold">Study Groups</h2>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Group
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {studyGroups.map((group) => (
                    <StudyGroupCard key={group.id} group={group} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="quizzes" className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-semibold">Live Quizzes</h2>
                  <Badge className="bg-green-100 text-green-700">
                    <Crown className="w-3 h-3 mr-1" />
                    Admin Feature
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {liveQuizzes.map((quiz) => (
                    <LiveQuizCard key={quiz.id} quiz={quiz} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="leaderboard" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Trophy className="w-5 h-5 mr-2" />
                      Community Leaderboard
                    </CardTitle>
                    <CardDescription>Top contributors this month</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { rank: 1, name: "Sarah Chen", points: 2450, badge: "Speaking Expert" },
                        { rank: 2, name: "Mike Johnson", points: 2180, badge: "Helper" },
                        { rank: 3, name: "Priya Sharma", points: 1950, badge: "Motivator" },
                        { rank: 4, name: "David Kim", points: 1720, badge: "Writing Guru" },
                        { rank: 5, name: "Emma Liu", points: 1580, badge: "Quiz Master" }
                      ].map((user) => (
                        <div key={user.rank} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                              user.rank === 1 ? 'bg-yellow-500' : 
                              user.rank === 2 ? 'bg-gray-400' : 
                              user.rank === 3 ? 'bg-orange-500' : 'bg-blue-500'
                            }`}>
                              {user.rank}
                            </div>
                            <div>
                              <div className="font-medium">{user.name}</div>
                              <Badge variant="outline" className="text-xs">
                                {user.badge}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">{user.points}</div>
                            <div className="text-xs text-muted-foreground">points</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active Members</span>
                  <span className="font-semibold">1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Study Groups</span>
                  <span className="font-semibold">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Posts Today</span>
                  <span className="font-semibold">45</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quizzes This Week</span>
                  <span className="font-semibold">8</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-medium text-blue-900">Speaking Practice</div>
                  <div className="text-sm text-blue-700">Today 7:00 PM</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="font-medium text-green-900">Vocabulary Quiz</div>
                  <div className="text-sm text-green-700">Tomorrow 8:00 PM</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="font-medium text-purple-900">Writing Workshop</div>
                  <div className="text-sm text-purple-700">Wed 6:00 PM</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
