import PageLayout from "@/components/PageLayout";

const Privacy = () => {
  return (
    <PageLayout title="Privacy Policy">
      <div className="space-y-4 text-muted-foreground text-sm">
        <p>
          We collect information you provide to deliver personalized learning,
          track progress, and improve the platform. This includes account
          details, study activity, and assessment results.
        </p>
        <p>
          Your data is stored securely and is never sold. We only share data
          with trusted service providers when required to deliver the service
          (e.g., payment processing, email delivery).
        </p>
        <p>
          You may request account deletion at any time by contacting
          support@linguaai.com.
        </p>
      </div>
    </PageLayout>
  );
};

export default Privacy;
