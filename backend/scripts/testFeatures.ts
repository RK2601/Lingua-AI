import prisma from "../src/lib/prisma";
import { evaluateWriting, evaluateSpeaking } from "../src/services/aiService";
import { generateQuestions } from "../src/services/questionGeneratorService";

const testFeatures = async () => {
  console.log("🧪 Testing LinguaAI Hub Features...\n");

  try {
    // 1. Generate Sample Questions
    console.log("1️⃣  Generating Sample Questions...");
    console.log("   - Writing questions...");
    const writingQuestions = await generateQuestions({
      questionType: "writing",
      count: 3,
      difficulty: "medium",
      topics: ["email writing", "workplace"],
      testType: "celpip-general",
    });
    console.log(`   ✅ Generated ${writingQuestions.length} writing questions`);

    console.log("   - Speaking questions...");
    const speakingQuestions = await generateQuestions({
      questionType: "speaking",
      count: 3,
      difficulty: "medium",
      topics: ["personal experience", "advice"],
      testType: "celpip-general",
    });
    console.log(`   ✅ Generated ${speakingQuestions.length} speaking questions`);

    console.log("   - Reading questions...");
    const readingQuestions = await generateQuestions({
      questionType: "reading",
      count: 5,
      difficulty: "medium",
      testType: "celpip-general",
    });
    console.log(`   ✅ Generated ${readingQuestions.length} reading questions`);

    console.log("   - Listening questions...");
    const listeningQuestions = await generateQuestions({
      questionType: "listening",
      count: 5,
      difficulty: "medium",
      testType: "celpip-general",
    });
    console.log(`   ✅ Generated ${listeningQuestions.length} listening questions`);

    // 2. Test AI Evaluation
    console.log("\n2️⃣  Testing AI Evaluation...");
    
    const sampleWriting = `Dear Manager,

I am writing to request time off for a family emergency. My grandmother is in the hospital and I need to be with her. I would like to take 3 days off starting tomorrow.

I have completed all my urgent tasks and have informed my team. I will be available by phone if anything urgent comes up.

Thank you for your understanding.

Best regards,
John`;

    console.log("   - Testing Writing Evaluation...");
    try {
      const writingEval = await evaluateWriting(
        sampleWriting,
        "email",
        "Write an email to your manager requesting time off for a family emergency (150-200 words)"
      );
      console.log(`   ✅ Writing evaluation completed`);
      console.log(`      Overall Score: ${writingEval.overallScore || "N/A"}`);
      console.log(`      Mistakes found: ${writingEval.mistakes?.length || 0}`);
      console.log(`      Strengths: ${writingEval.strengths?.length || 0}`);
    } catch (error: any) {
      console.log(`   ⚠️  Writing evaluation error: ${error.message}`);
    }

    const sampleSpeaking = "I had to solve a difficult problem when my computer crashed before an important presentation. I stayed calm, used my backup files, and asked a colleague for help. We got it working just in time.";

    console.log("   - Testing Speaking Evaluation...");
    try {
      const speakingEval = await evaluateSpeaking(
        sampleSpeaking,
        "personal-experience",
        "Describe a time you had to solve a difficult problem"
      );
      console.log(`   ✅ Speaking evaluation completed`);
      console.log(`      Overall Score: ${speakingEval.overallScore || "N/A"}`);
      console.log(`      Mistakes found: ${speakingEval.mistakes?.length || 0}`);
    } catch (error: any) {
      console.log(`   ⚠️  Speaking evaluation error: ${error.message}`);
    }

    // 3. Create Mock Exam
    console.log("\n3️⃣  Creating Mock Exam...");
    
    const allQuestions = [
      ...listeningQuestions.map(q => q.id),
      ...readingQuestions.map(q => q.id),
      ...writingQuestions.map(q => q.id),
      ...speakingQuestions.map(q => q.id),
    ];

    if (allQuestions.length >= 10) {
      const mockExam = await prisma.mockExam.create({
        data: {
          title: "CELPIP Full Length Mock Test - Sample",
          description: "A comprehensive full-length CELPIP mock test created for testing",
          testType: "celpip-general",
          listeningQuestions: listeningQuestions.slice(0, 6).map(q => q.id),
          readingQuestions: readingQuestions.slice(0, 6).map(q => q.id),
          writingQuestions: writingQuestions.slice(0, 2).map(q => q.id),
          speakingQuestions: speakingQuestions.slice(0, 2).map(q => q.id),
          difficulty: "medium",
          isActive: true,
        },
      });
      console.log(`   ✅ Created mock exam: ${mockExam.title}`);
      console.log(`      ID: ${mockExam.id}`);
      console.log(`      Questions: ${mockExam.listeningQuestions.length + mockExam.readingQuestions.length + mockExam.writingQuestions.length + mockExam.speakingQuestions.length} total`);
    } else {
      console.log(`   ⚠️  Not enough questions generated (need at least 10, got ${allQuestions.length})`);
    }

    // 4. Summary
    console.log("\n✅ Feature Testing Complete!");
    console.log("\n📊 Summary:");
    console.log(`   - Writing Questions: ${writingQuestions.length}`);
    console.log(`   - Speaking Questions: ${speakingQuestions.length}`);
    console.log(`   - Reading Questions: ${readingQuestions.length}`);
    console.log(`   - Listening Questions: ${listeningQuestions.length}`);
    console.log(`   - Total Questions: ${writingQuestions.length + speakingQuestions.length + readingQuestions.length + listeningQuestions.length}`);
    console.log("\n🔗 Next Steps:");
    console.log("   1. Login at http://localhost:8080/login");
    console.log("      Email: admin@linguaai.com");
    console.log("      Password: Admin123!");
    console.log("   2. Visit http://localhost:8080/admin/questions to review questions");
    console.log("   3. Visit http://localhost:8080/admin/mock-exams/builder to create more exams");
    console.log("   4. Test AI evaluation by taking a practice test");

  } catch (error: any) {
    console.error("❌ Error testing features:", error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

testFeatures();
