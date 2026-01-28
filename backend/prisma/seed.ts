import prisma from "../src/lib/prisma";

const run = async () => {
  const listening = await prisma.question.create({
    data: {
      testType: "celpip-general",
      section: "listening",
      questionType: "problem-solving",
      difficulty: "medium",
      content: {
        audioUrl: "https://example.com/audio.mp3",
        questions: [
          {
            text: "What is the main issue discussed?",
            options: ["Travel delays", "Billing mistake", "Lost luggage", "Schedule conflict"],
          },
        ],
      },
      correctAnswer: { selected: "Billing mistake" },
      explanation: "The speaker mentions an incorrect charge.",
      tags: ["intro", "practice"],
    },
  });

  const reading = await prisma.question.create({
    data: {
      testType: "celpip-general",
      section: "reading",
      questionType: "correspondence",
      difficulty: "medium",
      content: {
        passage: "Dear Facilities Manager, we are writing to report...",
        questions: [
          {
            text: "Why is the writer contacting the manager?",
            options: ["Requesting repairs", "Scheduling a tour", "Submitting feedback", "Reporting a delay"],
          },
        ],
      },
      correctAnswer: { selected: "Requesting repairs" },
      explanation: "The message requests maintenance support.",
      tags: ["intro", "practice"],
    },
  });

  const writing = await prisma.question.create({
    data: {
      testType: "celpip-general",
      section: "writing",
      questionType: "email",
      difficulty: "medium",
      content: {
        prompt: "Write an email to your manager requesting time off.",
        wordLimit: 150,
      },
      answerRubric: {
        criteria: ["content", "vocabulary", "readability", "taskFulfillment"],
      },
      explanation: "Address the request clearly and professionally.",
      tags: ["intro", "practice"],
    },
  });

  const speaking = await prisma.question.create({
    data: {
      testType: "celpip-general",
      section: "speaking",
      questionType: "personal-experience",
      difficulty: "medium",
      content: {
        prompt: "Describe a time you solved a difficult problem.",
        prepTime: 30,
        responseTime: 90,
      },
      answerRubric: {
        criteria: ["content", "vocabulary", "listenability", "taskFulfillment"],
      },
      explanation: "Focus on structure and clarity.",
      tags: ["intro", "practice"],
    },
  });

  await prisma.mockExam.create({
    data: {
      title: "CELPIP General Mock Exam #1",
      description: "Full-length practice test",
      testType: "celpip-general",
      listeningQuestions: [listening.id],
      readingQuestions: [reading.id],
      writingQuestions: [writing.id],
      speakingQuestions: [speaking.id],
      difficulty: "medium",
    },
  });
};

run()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
