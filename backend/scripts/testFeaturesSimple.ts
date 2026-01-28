import prisma from "../src/lib/prisma";

const testFeaturesSimple = async () => {
  console.log("🧪 Testing LinguaAI Hub Features (Simple Mode)...\n");

  try {
    // Check existing questions
    const questionCounts = await prisma.question.groupBy({
      by: ["section"],
      _count: true,
    });

    console.log("📊 Current Question Counts:");
    questionCounts.forEach((q) => {
      console.log(`   ${q.section}: ${q._count} questions`);
    });

    // Check mock exams
    const mockExamCount = await prisma.mockExam.count();
    console.log(`\n📝 Mock Exams: ${mockExamCount}`);

    // Check courses
    const courseCount = await prisma.course.count();
    console.log(`📚 Courses: ${courseCount}`);

    // Check users
    const userCount = await prisma.user.count();
    const adminCount = await prisma.adminUser.count();
    console.log(`👥 Users: ${userCount} (${adminCount} admins)`);

    // Create a simple mock exam if we have questions
    const listeningQs = await prisma.question.findMany({
      where: { section: "listening", isActive: true },
      take: 6,
    });
    const readingQs = await prisma.question.findMany({
      where: { section: "reading", isActive: true },
      take: 6,
    });
    const writingQs = await prisma.question.findMany({
      where: { section: "writing", isActive: true },
      take: 2,
    });
    const speakingQs = await prisma.question.findMany({
      where: { section: "speaking", isActive: true },
      take: 2,
    });

    if (listeningQs.length >= 6 && readingQs.length >= 6 && writingQs.length >= 2 && speakingQs.length >= 2) {
      const existingExam = await prisma.mockExam.findFirst({
        where: { title: { contains: "Sample" } },
      });

      if (!existingExam) {
        const mockExam = await prisma.mockExam.create({
          data: {
            title: "CELPIP Full Length Mock Test - Sample",
            description: "A comprehensive full-length CELPIP mock test",
            testType: "celpip-general",
            listeningQuestions: listeningQs.map(q => q.id),
            readingQuestions: readingQs.map(q => q.id),
            writingQuestions: writingQs.map(q => q.id),
            speakingQuestions: speakingQs.map(q => q.id),
            difficulty: "medium",
            isActive: true,
          },
        });
        console.log(`\n✅ Created sample mock exam: ${mockExam.title}`);
        console.log(`   ID: ${mockExam.id}`);
      } else {
        console.log(`\nℹ️  Sample mock exam already exists`);
      }
    } else {
      console.log(`\n⚠️  Not enough questions to create mock exam:`);
      console.log(`   Need: 6 listening, 6 reading, 2 writing, 2 speaking`);
      console.log(`   Have: ${listeningQs.length} listening, ${readingQs.length} reading, ${writingQs.length} writing, ${speakingQs.length} speaking`);
    }

    console.log("\n✅ Feature Check Complete!");
    console.log("\n🔗 Next Steps:");
    console.log("   1. Login at http://localhost:8080/login");
    console.log("      Email: admin@linguaai.com");
    console.log("      Password: Admin123!");
    console.log("   2. Visit http://localhost:8080/admin/content");
    console.log("      - Generate questions with AI (requires OPENAI_API_KEY)");
    console.log("      - Or bulk import questions via CSV");
    console.log("   3. Visit http://localhost:8080/admin/questions to review");
    console.log("   4. Visit http://localhost:8080/admin/mock-exams/builder to create exams");

  } catch (error: any) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

testFeaturesSimple();
