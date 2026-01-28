import PageLayout from "@/components/PageLayout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Explore the platform and try sample practice tasks.",
      features: ["Limited practice questions", "Basic progress tracking", "Community access"],
    },
    {
      name: "Weekly",
      price: "$15",
      description: "Short-term intensive prep with full access.",
      features: ["Full practice bank", "AI writing & speaking feedback", "Mock tests"],
    },
    {
      name: "Monthly",
      price: "$40",
      description: "Best for steady improvement and ongoing practice.",
      features: ["Everything in Weekly", "Advanced analytics", "Study plan generator"],
    },
    {
      name: "Lifetime",
      price: "$200",
      description: "Unlimited access forever with premium features.",
      features: ["All premium features", "Priority updates", "Lifetime account"],
    },
  ];

  return (
    <PageLayout
      title="Pricing"
      subtitle="Choose the plan that fits your study timeline."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {plans.map((plan) => (
          <Card key={plan.name} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <p className="text-3xl font-bold">{plan.price}</p>
              <p className="text-sm text-muted-foreground">{plan.description}</p>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {plan.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Start Free Trial</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
};

export default Pricing;
