import PageLayout from "@/components/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Faq = () => {
  const faqs = [
    {
      question: "How does AI evaluation work?",
      answer:
        "We analyze your responses using AI models aligned with official CELPIP/IELTS rubrics and provide targeted feedback.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Yes. You can cancel from your subscription page and keep access until the end of your billing period.",
    },
    {
      question: "Do you offer refunds?",
      answer:
        "Refunds are available within 7 days of purchase. See our refund policy for details.",
    },
  ];

  return (
    <PageLayout title="FAQ" subtitle="Answers to common questions.">
      <div className="space-y-4">
        {faqs.map((faq) => (
          <Card key={faq.question}>
            <CardHeader>
              <CardTitle className="text-lg">{faq.question}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {faq.answer}
            </CardContent>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
};

export default Faq;
