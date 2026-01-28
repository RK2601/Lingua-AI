import PageLayout from "@/components/PageLayout";

const Terms = () => {
  return (
    <PageLayout title="Terms of Service">
      <div className="space-y-4 text-muted-foreground text-sm">
        <p>
          By accessing LinguaAI Hub, you agree to use the platform responsibly
          and comply with all applicable laws. Accounts are for individual use
          only and may not be shared.
        </p>
        <p>
          Subscription fees are billed in advance. You may cancel at any time,
          and access will remain active until the end of the billing period.
        </p>
        <p>
          We reserve the right to update these terms. Continued use of the
          platform indicates acceptance of the updated terms.
        </p>
      </div>
    </PageLayout>
  );
};

export default Terms;
