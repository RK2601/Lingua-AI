import PageLayout from "@/components/PageLayout";

const Help = () => {
  return (
    <PageLayout
      title="Help Center"
      subtitle="Find guides and troubleshooting tips."
    >
      <div className="space-y-4 text-muted-foreground text-sm">
        <p>
          Need help getting started? Visit the dashboard to access study plans,
          practice modules, and full-length tests.
        </p>
        <p>
          If you experience an issue, contact support at support@linguaai.com and
          include a brief description of the problem.
        </p>
      </div>
    </PageLayout>
  );
};

export default Help;
