
import { TestStep } from '../types';

export const readingSteps: TestStep[] = [
  {
    id: 47,
    type: 'instructions',
    section: 'reading',
    title: 'Reading Test Instructions',
    content: 'In the Reading Test, you will read different types of texts and answer questions. The test has 4 parts with different time limits. Manage your time carefully as you cannot return to previous sections.',
    autoAdvance: false
  },
  {
    id: 48,
    type: 'video',
    section: 'reading',
    title: 'Reading Instructions Video',
    content: 'Watch the video instructions for the Reading section.',
    videoUrl: '/videos/reading-intro.mp4',
    duration: 90,
    isAutoPlay: true,
    autoAdvance: true
  },
  {
    id: 49,
    type: 'reading',
    section: 'reading',
    title: 'Reading Practice Task',
    content: `From: sarah.johnson@techcorp.com
To: all-staff@techcorp.com
Subject: Office Renovation Updates

Dear Team,

I hope this email finds you well. I am writing to inform you about the upcoming office renovation that will begin next Monday, March 15th, and is expected to continue for approximately three weeks.

During this period, please note the following important changes:
- The main conference room will be unavailable
- Temporary meeting spaces have been set up on the second floor
- Some parking spaces will be blocked for construction vehicles
- Normal business hours will continue as usual

We appreciate your patience during this improvement period.

Best regards,
Sarah Johnson
Facilities Manager`,
    hasTimer: true,
    timerDuration: 300,
    questions: [
      {
        id: 1,
        text: 'What is the main purpose of this email?',
        type: 'dropdown',
        options: ['To announce office renovation plans', 'To request employee feedback', 'To schedule a team meeting', 'To report construction delays']
      },
      {
        id: 2,
        text: 'How long will the renovation take?',
        type: 'dropdown',
        options: ['One week', 'Two weeks', 'Three weeks', 'One month']
      }
    ]
  }
];
