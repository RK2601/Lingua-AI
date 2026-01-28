
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  Pause, 
  Volume2, 
  Mic, 
  PenTool, 
  BookOpen, 
  Headphones,
  Clock,
  Star,
  Download,
  Share2
} from "lucide-react";
import Header from "@/components/Header";

const Podcasts = () => {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);

  const podcastSections = [
    {
      id: 'speaking',
      title: 'Speaking Mastery',
      icon: Mic,
      color: 'from-blue-500 to-blue-600',
      description: 'Improve your speaking skills with expert guidance',
      podcasts: [
        {
          id: 'sp1',
          title: 'Mastering Task 1: Giving Advice',
          duration: '15:30',
          description: 'Learn effective strategies for the advice-giving task',
          difficulty: 'Beginner',
          tips: ['Use modal verbs effectively', 'Structure your response', 'Practice empathy']
        },
        {
          id: 'sp2',
          title: 'Speaking Fluency and Pronunciation',
          duration: '22:45',
          description: 'Techniques to improve your natural speaking flow',
          difficulty: 'Intermediate',
          tips: ['Connected speech patterns', 'Stress and intonation', 'Common pronunciation errors']
        }
      ]
    },
    {
      id: 'writing',
      title: 'Writing Excellence',
      icon: PenTool,
      color: 'from-green-500 to-green-600',
      description: 'Master formal and informal writing tasks',
      podcasts: [
        {
          id: 'wr1',
          title: 'Email Writing Strategies',
          duration: '18:20',
          description: 'Perfect your email writing for different contexts',
          difficulty: 'Beginner',
          tips: ['Formal vs informal tone', 'Email structure', 'Common phrases']
        },
        {
          id: 'wr2',
          title: 'Advanced Writing Techniques',
          duration: '25:10',
          description: 'Cohesion, coherence, and complex structures',
          difficulty: 'Advanced',
          tips: ['Linking words', 'Paragraph development', 'Complex sentences']
        }
      ]
    },
    {
      id: 'reading',
      title: 'Reading Comprehension',
      icon: BookOpen,
      color: 'from-purple-500 to-purple-600',
      description: 'Enhance your reading speed and understanding',
      podcasts: [
        {
          id: 'rd1',
          title: 'Skimming and Scanning Techniques',
          duration: '12:15',
          description: 'Master efficient reading strategies',
          difficulty: 'Beginner',
          tips: ['Identify key words', 'Time management', 'Question types']
        },
        {
          id: 'rd2',
          title: 'Understanding Complex Texts',
          duration: '20:35',
          description: 'Tackle difficult passages with confidence',
          difficulty: 'Advanced',
          tips: ['Context clues', 'Inference skills', 'Academic vocabulary']
        }
      ]
    },
    {
      id: 'listening',
      title: 'Listening Skills',
      icon: Headphones,
      color: 'from-orange-500 to-orange-600',
      description: 'Sharpen your listening comprehension abilities',
      podcasts: [
        {
          id: 'ls1',
          title: 'Note-Taking While Listening',
          duration: '16:40',
          description: 'Effective note-taking strategies during audio tasks',
          difficulty: 'Intermediate',
          tips: ['Abbreviations and symbols', 'Key information focus', 'Multi-tasking skills']
        },
        {
          id: 'ls2',
          title: 'Understanding Different Accents',
          duration: '19:25',
          description: 'Prepare for various English accents in CELPIP',
          difficulty: 'Intermediate',
          tips: ['Canadian English features', 'Accent recognition', 'Practice resources']
        }
      ]
    }
  ];

  const handlePlayPause = (podcastId: string) => {
    if (currentlyPlaying === podcastId) {
      setCurrentlyPlaying(null);
    } else {
      setCurrentlyPlaying(podcastId);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">CELPIP Podcasts</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Listen to expert advice, tips, and strategies for each section of the CELPIP test. 
            Perfect for learning on the go!
          </p>
        </div>

        <Tabs defaultValue="all" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="all">All Podcasts</TabsTrigger>
            <TabsTrigger value="speaking">Speaking</TabsTrigger>
            <TabsTrigger value="writing">Writing</TabsTrigger>
            <TabsTrigger value="reading">Reading</TabsTrigger>
            <TabsTrigger value="listening">Listening</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="space-y-8">
              {podcastSections.map((section) => (
                <div key={section.id}>
                  <div className="flex items-center mb-4">
                    <div className={`bg-gradient-to-r ${section.color} rounded-lg p-2 mr-3`}>
                      <section.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{section.title}</h2>
                      <p className="text-muted-foreground">{section.description}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {section.podcasts.map((podcast) => (
                      <PodcastCard 
                        key={podcast.id}
                        podcast={podcast}
                        isPlaying={currentlyPlaying === podcast.id}
                        onPlayPause={() => handlePlayPause(podcast.id)}
                        getDifficultyColor={getDifficultyColor}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {podcastSections.map((section) => (
            <TabsContent key={section.id} value={section.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.podcasts.map((podcast) => (
                  <PodcastCard 
                    key={podcast.id}
                    podcast={podcast}
                    isPlaying={currentlyPlaying === podcast.id}
                    onPlayPause={() => handlePlayPause(podcast.id)}
                    getDifficultyColor={getDifficultyColor}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
};

const PodcastCard = ({ podcast, isPlaying, onPlayPause, getDifficultyColor }: any) => (
  <Card className="hover:shadow-lg transition-shadow">
    <CardHeader>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <CardTitle className="text-lg mb-2">{podcast.title}</CardTitle>
          <CardDescription>{podcast.description}</CardDescription>
        </div>
        <Badge className={getDifficultyColor(podcast.difficulty)}>
          {podcast.difficulty}
        </Badge>
      </div>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{podcast.duration}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Button size="sm" variant="outline">
            <Download className="w-4 h-4 mr-1" />
            Download
          </Button>
          <Button size="sm" variant="outline">
            <Share2 className="w-4 h-4 mr-1" />
            Share
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="font-medium text-sm">Key Tips Covered:</h4>
        <div className="flex flex-wrap gap-1">
          {podcast.tips.map((tip: string, index: number) => (
            <Badge key={index} variant="outline" className="text-xs">
              <Star className="w-3 h-3 mr-1" />
              {tip}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
        <Button 
          size="sm" 
          onClick={onPlayPause}
          className="bg-gradient-to-r from-blue-500 to-green-500"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 mr-2" />
          ) : (
            <Play className="w-4 h-4 mr-2" />
          )}
          {isPlaying ? 'Pause' : 'Play'}
        </Button>
        <div className="flex-1">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full w-0"></div>
          </div>
        </div>
        <Volume2 className="w-4 h-4 text-muted-foreground" />
      </div>
    </CardContent>
  </Card>
);

export default Podcasts;
