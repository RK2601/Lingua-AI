import { evaluateWriting, evaluateSpeaking } from "../src/services/aiService";

const testAIEvaluation = async () => {
  console.log("🤖 Testing AI Evaluation Features...\n");

  try {
    // Test Writing Evaluation
    console.log("1️⃣  Testing Writing Evaluation...");
    const sampleWriting = `Dear Manager,

I am writing to request time off for a family emergency. My grandmother is in the hospital and I need to be with her. I would like to take 3 days off starting tomorrow.

I have completed all my urgent tasks and have informed my team. I will be available by phone if anything urgent comes up.

Thank you for your understanding.

Best regards,
John`;

    console.log("   Sample text length:", sampleWriting.length, "characters");
    console.log("   Calling AI evaluation...");

    try {
      const writingEval = await evaluateWriting(
        sampleWriting,
        "email",
        "Write an email to your manager requesting time off for a family emergency (150-200 words)"
      );

      console.log("   ✅ Writing evaluation completed!");
      console.log(`   Overall Score: ${writingEval.overallScore || "N/A"}`);
      console.log(`   Estimated CELPIP Level: ${writingEval.estimatedCELPIPLevel || "N/A"}`);
      console.log(`   Word Count: ${writingEval.wordCount || "N/A"}`);
      console.log(`   Mistakes Found: ${writingEval.mistakes?.length || 0}`);
      console.log(`   Strengths: ${writingEval.strengths?.length || 0}`);
      console.log(`   Weaknesses: ${writingEval.weaknesses?.length || 0}`);
      
      if (writingEval.scores) {
        console.log("   Criterion Scores:");
        Object.entries(writingEval.scores).forEach(([criterion, score]) => {
          console.log(`     - ${criterion}: ${score}`);
        });
      }

      if (writingEval.mistakes && writingEval.mistakes.length > 0) {
        console.log("\n   Sample Mistakes:");
        writingEval.mistakes.slice(0, 3).forEach((mistake, i) => {
          console.log(`     ${i + 1}. "${mistake.text}" → "${mistake.correction}"`);
          console.log(`        Reason: ${mistake.reason}`);
        });
      }

      if (writingEval.improvedVersion) {
        console.log("\n   ✅ Improved version generated");
        console.log(`   Length: ${writingEval.improvedVersion.length} characters`);
      }

    } catch (error: any) {
      console.log(`   ❌ Writing evaluation error: ${error.message}`);
      if (error.message.includes("API key")) {
        console.log("   ⚠️  Make sure OPENAI_API_KEY is set in backend/.env");
      }
    }

    // Test Speaking Evaluation
    console.log("\n2️⃣  Testing Speaking Evaluation...");
    const sampleSpeaking = "I had to solve a difficult problem when my computer crashed before an important presentation. I stayed calm, used my backup files, and asked a colleague for help. We got it working just in time.";

    console.log("   Sample text length:", sampleSpeaking.length, "characters");
    console.log("   Calling AI evaluation...");

    try {
      const speakingEval = await evaluateSpeaking(
        sampleSpeaking,
        "personal-experience",
        "Describe a time you had to solve a difficult problem"
      );

      console.log("   ✅ Speaking evaluation completed!");
      console.log(`   Overall Score: ${speakingEval.overallScore || "N/A"}`);
      console.log(`   Estimated CELPIP Level: ${speakingEval.estimatedCELPIPLevel || "N/A"}`);
      console.log(`   Mistakes Found: ${speakingEval.mistakes?.length || 0}`);
      console.log(`   Strengths: ${speakingEval.strengths?.length || 0}`);
      console.log(`   Weaknesses: ${speakingEval.weaknesses?.length || 0}`);

      if (speakingEval.scores) {
        console.log("   Criterion Scores:");
        Object.entries(speakingEval.scores).forEach(([criterion, score]) => {
          console.log(`     - ${criterion}: ${score}`);
        });
      }

      if (speakingEval.mistakes && speakingEval.mistakes.length > 0) {
        console.log("\n   Sample Mistakes:");
        speakingEval.mistakes.slice(0, 3).forEach((mistake, i) => {
          console.log(`     ${i + 1}. "${mistake.text}" → "${mistake.correction}"`);
          console.log(`        Reason: ${mistake.reason}`);
        });
      }

    } catch (error: any) {
      console.log(`   ❌ Speaking evaluation error: ${error.message}`);
      if (error.message.includes("API key")) {
        console.log("   ⚠️  Make sure OPENAI_API_KEY is set in backend/.env");
      }
    }

    console.log("\n✅ AI Evaluation Testing Complete!");
    console.log("\n📝 Summary:");
    console.log("   - Writing evaluation: Tested with email sample");
    console.log("   - Speaking evaluation: Tested with personal experience sample");
    console.log("\n🔗 Next Steps:");
    console.log("   1. Login at http://localhost:8080/login");
    console.log("      Email: admin@linguaai.com");
    console.log("      Password: Admin123!");
    console.log("   2. Take a practice test to see AI evaluation in action");
    console.log("   3. Check test results to view detailed feedback");

  } catch (error: any) {
    console.error("❌ Error:", error.message);
    console.error(error.stack);
    process.exit(1);
  }
};

testAIEvaluation();
