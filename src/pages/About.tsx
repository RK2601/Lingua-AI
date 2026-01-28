import PageLayout from "@/components/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  return (
    <PageLayout
      title="About LinguaAI Hub"
      subtitle="Our mission is to make CELPIP and IELTS success achievable for everyone."
    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p>
              LinguaAI Hub blends expert exam strategies with AI-powered coaching
              to help learners reach their target scores faster. We focus on
              personalized feedback, structured study plans, and real test
              simulations that mirror official exams.
            </p>
            <p>
              Whether you are preparing for immigration, professional licensing,
              or academic goals, our platform gives you the tools to practice
              efficiently and track measurable improvement.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Why Choose Us</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <ul className="list-disc list-inside space-y-2">
              <li>AI-powered feedback for speaking and writing tasks.</li>
              <li>Full-length mock exams with authentic timing and structure.</li>
              <li>Personalized study plans aligned to your target score.</li>
              <li>Community features that keep you motivated and accountable.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
};

export default About;
