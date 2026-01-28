import PageLayout from "@/components/PageLayout";

const Cookie = () => {
  return (
    <PageLayout title="Cookie Policy">
      <div className="space-y-4 text-muted-foreground text-sm">
        <p>
          LinguaAI Hub uses cookies to keep you signed in, remember preferences,
          and analyze platform usage. Cookies help us improve your learning
          experience and deliver relevant content.
        </p>
        <p>
          You can control cookies in your browser settings. Disabling cookies
          may affect certain features such as saved sessions and personalized
          recommendations.
        </p>
      </div>
    </PageLayout>
  );
};

export default Cookie;
