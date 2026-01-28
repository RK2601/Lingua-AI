import prisma from "../src/lib/prisma";

const createSampleQuestions = async () => {
  console.log("📝 Creating Sample Questions...\n");

  try {
    // Listening Questions
    console.log("Creating Listening Questions...");
    const listeningQuestions = [
      {
        section: "listening" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "What is the main topic of the conversation?",
          options: [
            "Planning a vacation",
            "Booking a hotel",
            "Canceling a reservation",
            "Complaining about service",
          ],
        },
        correctAnswer: { answer: "1" },
        explanation: "The conversation focuses on booking a hotel room.",
        isActive: true,
      },
      {
        section: "listening" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "What time does the meeting start?",
          options: ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM"],
        },
        correctAnswer: { answer: "1" },
        explanation: "The meeting is scheduled for 10:00 AM.",
        isActive: true,
      },
      {
        section: "listening" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "easy" as const,
        content: {
          prompt: "Where is the nearest bank?",
          options: [
            "Next to the library",
            "Across from the park",
            "Behind the post office",
            "In front of the school",
          ],
        },
        correctAnswer: { answer: "2" },
        explanation: "The bank is located across from the park.",
        isActive: true,
      },
      {
        section: "listening" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "What does the woman want to do?",
          options: [
            "Return a product",
            "Exchange a product",
            "Get a refund",
            "Buy a warranty",
          ],
        },
        correctAnswer: { answer: "1" },
        explanation: "She wants to exchange the product for a different size.",
        isActive: true,
      },
      {
        section: "listening" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "hard" as const,
        content: {
          prompt: "What is the speaker's main concern?",
          options: [
            "Budget constraints",
            "Time management",
            "Quality control",
            "Staff training",
          ],
        },
        correctAnswer: { answer: "2" },
        explanation: "The speaker is primarily concerned about managing time effectively.",
        isActive: true,
      },
      {
        section: "listening" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "How much does the ticket cost?",
          options: ["$15", "$20", "$25", "$30"],
        },
        correctAnswer: { answer: "2" },
        explanation: "The ticket price is $25.",
        isActive: true,
      },
    ];

    // Reading Questions
    console.log("Creating Reading Questions...");
    const readingQuestions = [
      {
        section: "reading" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "What is the main purpose of this notice?",
          passage: "NOTICE: The library will be closed for renovations from March 1st to March 15th. During this time, all books can be returned at the drop box located at the main entrance. Online services will remain available.",
          options: [
            "To announce a new service",
            "To inform about temporary closure",
            "To advertise renovations",
            "To promote online services",
          ],
        },
        correctAnswer: { answer: "1" },
        explanation: "The notice informs readers about the temporary closure for renovations.",
        isActive: true,
      },
      {
        section: "reading" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "According to the passage, what should customers do?",
          passage: "Customer Service Policy: All returns must be made within 30 days of purchase. Items must be in original packaging with tags attached. Receipts are required for all returns.",
          options: [
            "Return items within 30 days",
            "Keep original packaging",
            "Attach tags to items",
            "All of the above",
          ],
        },
        correctAnswer: { answer: "3" },
        explanation: "All of the above conditions must be met for returns.",
        isActive: true,
      },
      {
        section: "reading" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "easy" as const,
        content: {
          prompt: "What time does the store open?",
          passage: "Store Hours: Monday to Friday: 9:00 AM - 6:00 PM. Saturday: 10:00 AM - 5:00 PM. Sunday: Closed.",
          options: ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM"],
        },
        correctAnswer: { answer: "1" },
        explanation: "The store opens at 9:00 AM on weekdays.",
        isActive: true,
      },
      {
        section: "reading" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "What is the author's opinion about public transportation?",
          passage: "Public transportation has become increasingly reliable and affordable in recent years. Many cities have invested in modern infrastructure, making it a viable alternative to private vehicles. However, some routes still need improvement.",
          options: [
            "Completely negative",
            "Mostly positive",
            "Completely positive",
            "Mostly negative",
          ],
        },
        correctAnswer: { answer: "1" },
        explanation: "The author is mostly positive but acknowledges areas for improvement.",
        isActive: true,
      },
      {
        section: "reading" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "hard" as const,
        content: {
          prompt: "What can be inferred from the passage?",
          passage: "The company's quarterly report shows a 15% increase in revenue compared to the previous year. This growth is attributed to successful expansion into new markets and improved customer retention strategies.",
          options: [
            "The company is struggling",
            "The company is growing",
            "The company is stable",
            "The company is declining",
          ],
        },
        correctAnswer: { answer: "1" },
        explanation: "The 15% revenue increase indicates the company is growing.",
        isActive: true,
      },
      {
        section: "reading" as const,
        testType: "celpip-general" as const,
        questionType: "multiple-choice" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "What is the best title for this passage?",
          passage: "Climate change is one of the most pressing issues of our time. Scientists worldwide are working to understand its causes and develop solutions. Individual actions, combined with policy changes, are essential to address this global challenge.",
          options: [
            "The History of Climate",
            "Understanding Climate Change",
            "Weather Patterns",
            "Natural Disasters",
          ],
        },
        correctAnswer: { answer: "1" },
        explanation: "The passage discusses understanding and addressing climate change.",
        isActive: true,
      },
    ];

    // Writing Questions
    console.log("Creating Writing Questions...");
    const writingQuestions = [
      {
        section: "writing" as const,
        testType: "celpip-general" as const,
        questionType: "email" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "Write an email to your manager requesting time off for a family emergency. Include: reason for request, dates needed, and how you'll handle your responsibilities.",
          wordCount: { min: 150, max: 200 },
        },
        isActive: true,
      },
      {
        section: "writing" as const,
        testType: "celpip-general" as const,
        questionType: "email" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "Write an email to a friend inviting them to a party. Include: date, time, location, and what to bring.",
          wordCount: { min: 150, max: 200 },
        },
        isActive: true,
      },
    ];

    // Speaking Questions
    console.log("Creating Speaking Questions...");
    const speakingQuestions = [
      {
        section: "speaking" as const,
        testType: "celpip-general" as const,
        questionType: "personal-experience" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "Describe a time when you had to solve a difficult problem. Explain what the problem was, what you did, and what you learned.",
          timeLimit: 60,
        },
        isActive: true,
      },
      {
        section: "speaking" as const,
        testType: "celpip-general" as const,
        questionType: "giving-advice" as const,
        difficulty: "medium" as const,
        content: {
          prompt: "A friend is moving to a new city and asks for your advice. Give them three pieces of advice about settling in.",
          timeLimit: 60,
        },
        isActive: true,
      },
    ];

    // Insert all questions
    const createdListening = await prisma.question.createMany({
      data: listeningQuestions,
      skipDuplicates: true,
    });

    const createdReading = await prisma.question.createMany({
      data: readingQuestions,
      skipDuplicates: true,
    });

    const createdWriting = await prisma.question.createMany({
      data: writingQuestions,
      skipDuplicates: true,
    });

    const createdSpeaking = await prisma.question.createMany({
      data: speakingQuestions,
      skipDuplicates: true,
    });

    console.log(`\n✅ Created Questions:`);
    console.log(`   Listening: ${createdListening.count}`);
    console.log(`   Reading: ${createdReading.count}`);
    console.log(`   Writing: ${createdWriting.count}`);
    console.log(`   Speaking: ${createdSpeaking.count}`);
    console.log(`   Total: ${createdListening.count + createdReading.count + createdWriting.count + createdSpeaking.count}`);

    // Now create a mock exam
    const allListening = await prisma.question.findMany({
      where: { section: "listening", isActive: true },
      take: 6,
    });
    const allReading = await prisma.question.findMany({
      where: { section: "reading", isActive: true },
      take: 6,
    });
    const allWriting = await prisma.question.findMany({
      where: { section: "writing", isActive: true },
      take: 2,
    });
    const allSpeaking = await prisma.question.findMany({
      where: { section: "speaking", isActive: true },
      take: 2,
    });

    if (allListening.length >= 6 && allReading.length >= 6 && allWriting.length >= 2 && allSpeaking.length >= 2) {
      const existingExam = await prisma.mockExam.findFirst({
        where: { title: { contains: "Sample" } },
      });

      if (!existingExam) {
        const mockExam = await prisma.mockExam.create({
          data: {
            title: "CELPIP Full Length Mock Test - Sample",
            description: "A comprehensive full-length CELPIP mock test with sample questions",
            testType: "celpip-general",
            listeningQuestions: allListening.map(q => q.id),
            readingQuestions: allReading.map(q => q.id),
            writingQuestions: allWriting.map(q => q.id),
            speakingQuestions: allSpeaking.map(q => q.id),
            difficulty: "medium",
            isActive: true,
          },
        });
        console.log(`\n✅ Created Mock Exam: ${mockExam.title}`);
        console.log(`   ID: ${mockExam.id}`);
        console.log(`   Total Questions: ${allListening.length + allReading.length + allWriting.length + allSpeaking.length}`);
      } else {
        console.log(`\nℹ️  Sample mock exam already exists`);
      }
    }

    console.log("\n✅ Sample Data Creation Complete!");

  } catch (error: any) {
    console.error("❌ Error:", error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

createSampleQuestions();
