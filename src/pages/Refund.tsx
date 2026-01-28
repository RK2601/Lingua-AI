import PageLayout from "@/components/PageLayout";

const Refund = () => {
  return (
    <PageLayout title="Refund Policy">
      <div className="space-y-4 text-muted-foreground text-sm">
        <p>
          If you are not satisfied with your subscription, you may request a
          refund within 7 days of purchase. Refund eligibility may vary based
          on usage and promotional terms.
        </p>
        <p>
          To request a refund, email support@linguaai.com with your account
          email, purchase date, and reason for the request.
        </p>
        <p>
          Approved refunds are processed within 5-10 business days depending on
          your payment provider.
        </p>
      </div>
    </PageLayout>
  );
};

export default Refund;
