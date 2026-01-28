
import { TestStep } from '../types';

export const listeningSteps: TestStep[] = [
  {
    id: 4,
    type: 'instructions',
    section: 'listening',
    title: 'Listening Test Instructions',
    content: 'In the Listening Test, you will hear different types of conversations and talks. You will answer questions based on what you hear. Each recording will be played only once. The listening test has 6 parts with different question types.',
    autoAdvance: false
  },
  {
    id: 5,
    type: 'video',
    section: 'listening',
    title: 'Listening Test Introduction',
    content: 'Listen to the instructions for the Listening section.',
    videoUrl: '/videos/listening-intro.mp4',
    duration: 60,
    isAutoPlay: true,
    autoAdvance: true
  },
  {
    id: 6,
    type: 'questions',
    section: 'listening',
    title: 'Practice Question',
    content: 'This is a practice question to help you get familiar with the format.',
    hasTimer: true,
    timerDuration: 30,
    audioUrl: '/audio/practice-listening.mp3',
    questions: [{
      id: 1,
      text: 'What is the main topic of the conversation?',
      type: 'multiple-choice',
      options: ['Work schedules', 'Vacation plans', 'Office supplies', 'Meeting arrangements'],
      correct: 1
    }]
  },
  {
    id: 7,
    type: 'instructions',
    section: 'listening',
    part: 1,
    title: 'Part 1: Listening to Problem Solving',
    content: 'You will hear a conversation between two people discussing a problem. The conversation is about 1.5 to 2 minutes long. Listen carefully as you will answer 8 questions about what you hear.',
    autoAdvance: false
  },
  {
    id: 8,
    type: 'instructions',
    section: 'listening',
    part: 1,
    title: 'Part 1: Detailed Instructions',
    content: 'Listen to the conversation between co-workers discussing a workplace issue. You will hear the conversation in segments, with questions after each segment. Each question has four possible answers.',
    imageUrl: '/images/workplace-conversation.jpg',
    autoAdvance: false
  },
  {
    id: 9,
    type: 'audio',
    section: 'listening',
    part: 1,
    title: 'Audio Segment 1',
    content: 'Listen to the first part of the conversation.',
    audioUrl: '/audio/listening-p1-seg1.mp3',
    duration: 40,
    autoAdvance: true
  },
  {
    id: 10,
    type: 'questions',
    section: 'listening',
    part: 1,
    title: 'Questions 1-3',
    content: 'Answer the following questions based on what you heard in the first segment.',
    hasTimer: true,
    timerDuration: 30,
    questions: [
      {
        id: 1,
        text: 'What is the main problem discussed?',
        type: 'image-choice',
        options: ['Technical issues with computers', 'Budget constraints for new equipment', 'Scheduling conflicts with meetings', 'Staff shortage in the department'],
        imageOptions: ['/images/tech-problem.jpg', '/images/budget-problem.jpg', '/images/schedule-problem.jpg', '/images/staff-problem.jpg'],
        correct: 0
      },
      {
        id: 2,
        text: 'Who is primarily responsible for solving this problem?',
        type: 'multiple-choice',
        options: ['The department manager', 'The IT support team', 'Both speakers together', 'An external contractor'],
        correct: 2
      },
      {
        id: 3,
        text: 'When does this problem need to be resolved?',
        type: 'multiple-choice',
        options: ['By the end of today', 'Within the next two days', 'By the end of the week', 'No specific deadline mentioned'],
        correct: 1
      }
    ]
  }
];
