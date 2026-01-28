
import { TestStep } from '../types';

export const setupSteps: TestStep[] = [
  {
    id: 1,
    type: 'popup',
    section: 'setup',
    title: 'CELPIP General Training Test',
    content: 'Welcome to the CELPIP test. This test will evaluate your English language proficiency across four skills: Listening, Reading, Writing, and Speaking. The entire test takes approximately 3 hours to complete.',
    autoAdvance: false
  },
  {
    id: 2,
    type: 'instructions',
    section: 'setup',
    title: 'General Instructions',
    content: 'Before you begin, please read these important instructions carefully. Make sure you have a stable internet connection and a quiet environment. You will not be able to pause the test once started. Each section will have specific time limits, and you cannot return to previous questions once you move forward.',
    autoAdvance: false
  },
  {
    id: 3,
    type: 'video',
    section: 'setup',
    title: 'CELPIP Test Overview',
    content: 'Watch this introduction video to understand the test format and four main components: Listening, Reading, Writing, and Speaking.',
    videoUrl: '/videos/celpip-intro.mp4',
    duration: 120,
    isAutoPlay: true,
    autoAdvance: true
  }
];
