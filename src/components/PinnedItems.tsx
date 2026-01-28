
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Pin, 
  X, 
  Search, 
  BookOpen, 
  MessageSquare, 
  Lightbulb,
  FileText,
  Star,
  Calendar
} from "lucide-react";

const PinnedItems = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [pinnedItems, setPinnedItems] = useState([
    {
      id: 1,
      type: 'vocabulary',
      title: 'Sophisticated',
      content: 'Advanced in knowledge, taste, or understanding',
      example: 'She gave a sophisticated analysis of the economic situation.',
      dateAdded: '2 days ago',
      category: 'Advanced Vocabulary'
    },
    {
      id: 2,
      type: 'tip',
      title: 'Speaking Fluency Tip',
      content: 'Use filler phrases like "That\'s an interesting question" to buy thinking time',
      example: 'When asked about your opinion, start with this phrase while organizing your thoughts.',
      dateAdded: '1 week ago',
      category: 'Speaking Tips'
    },
    {
      id: 3,
      type: 'grammar',
      title: 'Conditional Sentences',
      content: 'If + past simple, would + base verb (Second conditional)',
      example: 'If I had more time, I would study abroad.',
      dateAdded: '3 days ago',
      category: 'Grammar Rules'
    },
    {
      id: 4,
      type: 'strategy',
      title: 'Reading Comprehension Strategy',
      content: 'Always read the questions before reading the passage',
      example: 'This helps you focus on relevant information while reading.',
      dateAdded: '5 days ago',
      category: 'Test Strategies'
    },
    {
      id: 5,
      type: 'vocabulary',
      title: 'Ubiquitous',
      content: 'Present, appearing, or found everywhere',
      example: 'Smartphones have become ubiquitous in modern society.',
      dateAdded: '1 day ago',
      category: 'Advanced Vocabulary'
    },
    {
      id: 6,
      type: 'writing',
      title: 'Email Closing Phrases',
      content: 'Formal: "I look forward to hearing from you" / Informal: "Hope to hear from you soon"',
      example: 'Use formal closings for business emails and informal for personal ones.',
      dateAdded: '4 days ago',
      category: 'Writing Templates'
    }
  ]);

  const removePin = (id: number) => {
    setPinnedItems(pinnedItems.filter(item => item.id !== id));
  };

  const getItemIcon = (type: string) => {
    switch (type) {
      case 'vocabulary': return <BookOpen className="w-4 h-4" />;
      case 'tip': return <Lightbulb className="w-4 h-4" />;
      case 'grammar': return <FileText className="w-4 h-4" />;
      case 'strategy': return <Star className="w-4 h-4" />;
      case 'writing': return <MessageSquare className="w-4 h-4" />;
      default: return <Pin className="w-4 h-4" />;
    }
  };

  const getItemColor = (type: string) => {
    switch (type) {
      case 'vocabulary': return 'bg-blue-100 text-blue-800';
      case 'tip': return 'bg-yellow-100 text-yellow-800';
      case 'grammar': return 'bg-green-100 text-green-800';
      case 'strategy': return 'bg-purple-100 text-purple-800';
      case 'writing': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredItems = pinnedItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Pinned Items</h2>
          <p className="text-muted-foreground">Your saved vocabulary, tips, and strategies</p>
        </div>
        <Badge variant="outline" className="text-sm">
          {pinnedItems.length} items pinned
        </Badge>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search pinned items..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Categories Summary */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
        {[
          { name: 'Vocabulary', count: pinnedItems.filter(item => item.type === 'vocabulary').length, color: 'bg-blue-100 text-blue-800' },
          { name: 'Tips', count: pinnedItems.filter(item => item.type === 'tip').length, color: 'bg-yellow-100 text-yellow-800' },
          { name: 'Grammar', count: pinnedItems.filter(item => item.type === 'grammar').length, color: 'bg-green-100 text-green-800' },
          { name: 'Strategies', count: pinnedItems.filter(item => item.type === 'strategy').length, color: 'bg-purple-100 text-purple-800' },
          { name: 'Writing', count: pinnedItems.filter(item => item.type === 'writing').length, color: 'bg-pink-100 text-pink-800' },
          { name: 'Other', count: pinnedItems.filter(item => !['vocabulary', 'tip', 'grammar', 'strategy', 'writing'].includes(item.type)).length, color: 'bg-gray-100 text-gray-800' }
        ].map((category) => (
          <div key={category.name} className="text-center p-2 bg-gray-50 rounded-lg">
            <div className="font-semibold">{category.count}</div>
            <div className="text-xs text-muted-foreground">{category.name}</div>
          </div>
        ))}
      </div>

      {/* Pinned Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <Card key={item.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`p-1 rounded ${getItemColor(item.type)}`}>
                    {getItemIcon(item.type)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription className="text-sm">{item.category}</CardDescription>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removePin(item.id)}
                  className="text-muted-foreground hover:text-red-600"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <p className="text-sm">{item.content}</p>
              
              {item.example && (
                <div className="p-2 bg-gray-50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Example:</p>
                  <p className="text-sm italic">{item.example}</p>
                </div>
              )}
              
              <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{item.dateAdded}</span>
                </div>
                <Pin className="w-3 h-3 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Pin className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No pinned items found</h3>
            <p className="text-muted-foreground">
              {searchQuery ? 'Try adjusting your search terms' : 'Start pinning vocabulary, tips, and strategies as you learn!'}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PinnedItems;
