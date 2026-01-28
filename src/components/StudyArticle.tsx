
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, User } from "lucide-react";

interface StudyArticleProps {
  title: string;
  excerpt: string;
  readTime: string;
  category: string;
  author?: string;
  publishDate?: string;
  onClick?: () => void;
}

const StudyArticle = ({ 
  title, 
  excerpt, 
  readTime, 
  category, 
  author = "CELPIP Expert",
  publishDate = "Today",
  onClick 
}: StudyArticleProps) => {
  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={onClick}>
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <Badge variant="outline">{category}</Badge>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="w-3 h-3 mr-1" />
            {readTime}
          </div>
        </div>
        <CardTitle className="text-xl hover:text-blue-600 transition-colors line-clamp-2">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="mb-4 leading-relaxed line-clamp-3">
          {excerpt}
        </CardDescription>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-muted-foreground">
            <User className="w-3 h-3 mr-1" />
            <span>{author}</span>
            <span className="mx-2">•</span>
            <span>{publishDate}</span>
          </div>
          <Button variant="ghost" size="sm" className="hover:bg-blue-50 hover:text-blue-600">
            Read More
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudyArticle;
