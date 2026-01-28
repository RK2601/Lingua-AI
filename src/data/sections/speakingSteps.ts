
import { TestStep } from '../types';

export const speakingSteps: TestStep[] = [
  {
    id: 58,
    type: 'instructions',
    section: 'speaking',
    title: 'Speaking Test Instructions',
    content: 'In the Speaking Test, you will complete 8 tasks. Each task has preparation time followed by response time. Speak clearly and naturally. Your responses will be recorded and evaluated for fluency, vocabulary, grammar, and pronunciation.',
    autoAdvance: false
  },
  {
    id: 59,
    type: 'video',
    section: 'speaking',
    title: 'Speaking Instructions Video',
    content: 'Watch the video instructions for the Speaking section.',
    videoUrl: '/videos/speaking-intro.mp4',
    duration: 90,
    isAutoPlay: true,
    autoAdvance: true
  },
  {
    id: 60,
    type: 'speaking',
    section: 'speaking',
    title: 'Practice Task',
    content: 'This is a practice task to help you get familiar with the speaking format. Talk about your favorite hobby and explain why you enjoy it.',
    hasTimer: true,
    timerDuration: 60,
    prepTime: 30
  },
  {
    id: 61,
    type: 'speaking',
    section: 'speaking',
    title: 'Task 1: Giving Advice',
    content: 'Your friend is asking for advice about a situation. Your friend tells you: "I\'ve been offered two jobs - one pays more but requires long hours and travel, the other pays less but has better work-life balance. I\'m not sure which one to choose." Give your friend advice.',
    hasTimer: true,
    timerDuration: 90,
    prepTime: 30
  },
  {
    id: 62,
    type: 'speaking',
    section: 'speaking',
    title: 'Task 2: Talking about Personal Experience',
    content: 'Talk about a time when you had to overcome a difficult challenge. Describe what the challenge was, what you did to overcome it, and what you learned from the experience.',
    hasTimer: true,
    timerDuration: 60,
    prepTime: 30
  },
  {
    id: 63,
    type: 'speaking',
    section: 'speaking',
    title: 'Task 3: Describing a Scene',
    content: 'Describe what you see in this picture. Talk about the people, their actions, the location, and the general atmosphere.',
    hasTimer: true,
    timerDuration: 60,
    prepTime: 30,
    imageUrl: '/images/office-scene.jpg'
  },
  {
    id: 64,
    type: 'speaking',
    section: 'speaking',
    title: 'Task 4: Making Predictions',
    content: 'Look at this picture. What do you think will most probably happen next? Give reasons for your predictions.',
    hasTimer: true,
    timerDuration: 60,
    prepTime: 30,
    imageUrl: '/images/classroom-scene.jpg'
  },
  {
    id: 65,
    type: 'speaking',
    section: 'speaking',
    title: 'Task 5: Comparing and Persuading',
    content: 'Your family is relocating to another area and you are looking for a new home. You found two suitable options. Choose the option that you prefer and persuade a family member that your choice is the better choice.',
    hasTimer: true,
    timerDuration: 60,
    prepTime: 60,
    options: ['New Downtown Townhouse - $520,000, 3 bedrooms and 1 bathroom, 1350 square feet, close to public transportation and shopping', 'Detached Home in Quiet Neighbourhood - $485,000, 3 bedrooms and 3 bathrooms, 2000 square feet, 30 minutes from downtown, 5 minutes from shops'],
    imageOptions: ['/images/downtown-townhouse.jpg', '/images/quiet-neighbourhood-home.jpg']
  },
  {
    id: 66,
    type: 'speaking',
    section: 'speaking',
    title: 'Task 6: Dealing with a Difficult Situation',
    content: 'A close cousin who lives in another country is coming to visit for a year. She tells you that she would like to stay at your place to explore your country\'s culture and spend time with you. Your roommate does not agree and says you will have to move out if she comes. Choose ONE approach: EITHER talk to your cousin and explain why she cannot move in for a year, OR talk to your roommate and explain why your cousin should be allowed to move in with you for a year.',
    hasTimer: true,
    timerDuration: 60,
    prepTime: 60,
    options: ['Talk to your cousin - explain why she cannot move in', 'Talk to your roommate - explain why your cousin should be allowed']
  },
  {
    id: 67,
    type: 'speaking',
    section: 'speaking',
    title: 'Task 7: Expressing Opinions',
    content: 'Answer the following question: Do you think that young adults should pay rent to their parents if they do not move out by the age of 21? Explain your reasons with specific examples.',
    hasTimer: true,
    timerDuration: 90,
    prepTime: 30
  },
  {
    id: 68,
    type: 'speaking',
    section: 'speaking',
    title: 'Task 8: Describing an Unusual Situation',
    content: 'You are in a furniture store and you see a table you would like to buy, but the store clerk won\'t let you take a photo. Phone a member of your family. Provide a full and clear description of the table and ask if you can buy the table.',
    hasTimer: true,
    timerDuration: 60,
    prepTime: 30,
    imageUrl: '/images/unusual-watermelon-table.jpg'
  }
];
