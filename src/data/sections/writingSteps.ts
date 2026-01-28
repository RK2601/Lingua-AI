
import { TestStep } from '../types';

export const writingSteps: TestStep[] = [
  {
    id: 54,
    type: 'instructions',
    section: 'writing',
    title: 'Writing Test Instructions',
    content: 'In the Writing Test, you will complete two tasks. Task 1 requires you to write an email (about 150-200 words), and Task 2 requires you to respond to a survey question (about 150-200 words). You have approximately 53 minutes total.',
    autoAdvance: false
  },
  {
    id: 55,
    type: 'video',
    section: 'writing',
    title: 'Writing Instructions Video',
    content: 'Watch the video instructions for the Writing section.',
    videoUrl: '/videos/writing-intro.mp4',
    duration: 75,
    isAutoPlay: true,
    autoAdvance: true
  },
  {
    id: 56,
    type: 'writing',
    section: 'writing',
    title: 'Task 1: Writing an Email',
    content: 'You recently signed up for a home internet service with a one-year contract. However, you have experienced several issues including frequent connection drops, slow speeds, and poor customer service. Write an email to the internet provider\'s customer service department. Your email should explain the problems, describe the impact on your daily activities, express your dissatisfaction, and request specific actions.',
    hasTimer: true,
    timerDuration: 1560, // 26 minutes
    questions: [{
      id: 1,
      text: 'Write an email addressing the internet connection problems.',
      type: 'text',
      wordLimit: '150-200 words'
    }]
  },
  {
    id: 57,
    type: 'writing',
    section: 'writing',
    title: 'Task 2: Responding to Survey Questions',
    content: 'Choose one of the topics below and write your response in 150-200 words. You have 25 minutes to complete this task.',
    hasTimer: true,
    timerDuration: 1500, // 25 minutes
    questions: [{
      id: 1,
      text: 'Select a topic and write 150-200 words expressing your opinion with reasons and examples.',
      type: 'text',
      options: [
        'Some people think that technology has made our lives easier, while others believe it has made life more complicated. What is your opinion?',
        'Many cities are implementing measures to reduce pollution. What do you think is the most effective way to protect the environment in urban areas?',
        'Work-life balance is becoming increasingly important. What strategies do you think are most effective for maintaining a healthy balance between work and personal life?'
      ],
      wordLimit: '150-200 words'
    }]
  }
];
