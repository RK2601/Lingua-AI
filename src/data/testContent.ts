
export interface TestQuestion {
  id: string;
  type: 'speaking' | 'writing' | 'reading' | 'listening';
  task: string;
  question: string;
  instructions: string;
  preparationTime?: number;
  responseTime?: number;
  wordLimit?: string;
  content?: string;
  audioUrl?: string;
  options?: string[];
  correctAnswer?: string;
}

export const testQuestions: TestQuestion[] = [
  // Speaking Questions
  {
    id: 'sp1',
    type: 'speaking',
    task: 'Giving Advice',
    question: 'Your friend is having trouble managing their time between work and personal life. Give them some advice.',
    instructions: 'You have 30 seconds to prepare and 90 seconds to speak.',
    preparationTime: 30,
    responseTime: 90
  },
  {
    id: 'sp2',
    type: 'speaking',
    task: 'Talking about a Personal Experience',
    question: 'Tell me about a time when you had to learn something completely new. What was it and how did you approach learning it?',
    instructions: 'You have 30 seconds to prepare and 60 seconds to speak.',
    preparationTime: 30,
    responseTime: 60
  },
  {
    id: 'sp3',
    type: 'speaking',
    task: 'Describing a Scene',
    question: 'Look at this picture and describe what you see. Tell me about the people, their activities, and the setting.',
    instructions: 'You have 30 seconds to prepare and 60 seconds to speak.',
    preparationTime: 30,
    responseTime: 60
  },
  {
    id: 'sp4',
    type: 'speaking',
    task: 'Making Predictions',
    question: 'What do you think education will look like in 20 years? Consider technology, teaching methods, and student experiences.',
    instructions: 'You have 30 seconds to prepare and 60 seconds to speak.',
    preparationTime: 30,
    responseTime: 60
  },

  // Writing Questions
  {
    id: 'wr1',
    type: 'writing',
    task: 'Writing an Email',
    question: 'Write an email to your landlord about a maintenance issue in your apartment. Be polite but firm about getting it resolved quickly.',
    instructions: 'You have 27 minutes to complete this task.',
    wordLimit: '150-200 words'
  },
  {
    id: 'wr2',
    type: 'writing',
    task: 'Responding to Survey Questions',
    question: 'Your local community center is asking for feedback about their programs. Answer the following questions: 1) Which programs do you find most valuable? 2) What new programs would you like to see? 3) How can they improve existing services?',
    instructions: 'You have 26 minutes to complete this task.',
    wordLimit: '150-200 words'
  },

  // Reading Questions
  {
    id: 'rd1',
    type: 'reading',
    task: 'Reading Comprehension',
    question: 'What is the main purpose of the passage?',
    instructions: 'Read the passage carefully and choose the best answer.',
    content: `Climate change is one of the most pressing issues of our time, affecting ecosystems, weather patterns, and human societies worldwide. Scientists have documented rising global temperatures, melting ice caps, and increasing frequency of extreme weather events. The primary cause is the emission of greenhouse gases, particularly carbon dioxide from burning fossil fuels.

Governments and organizations worldwide are implementing various strategies to combat climate change. These include transitioning to renewable energy sources like solar and wind power, improving energy efficiency in buildings and transportation, and developing carbon capture technologies. Additionally, reforestation efforts and sustainable agriculture practices are being promoted to absorb carbon dioxide from the atmosphere.

Individual actions also play a crucial role in addressing climate change. People can reduce their carbon footprint by using public transportation, consuming less meat, recycling, and choosing energy-efficient appliances. Education and awareness campaigns help people understand how their daily choices impact the environment.

While the challenge is significant, technological innovations and international cooperation offer hope for a sustainable future. The Paris Agreement, signed by nearly 200 countries, demonstrates global commitment to limiting temperature rise and achieving carbon neutrality by mid-century.`,
    options: [
      'To describe the causes of climate change',
      'To explain various approaches to addressing climate change',
      'To criticize government policies on environmental issues',
      'To promote specific renewable energy technologies'
    ],
    correctAnswer: 'To explain various approaches to addressing climate change'
  },
  {
    id: 'rd2',
    type: 'reading',
    task: 'Reading Comprehension',
    question: 'According to the passage, which of the following is NOT mentioned as an individual action to combat climate change?',
    instructions: 'Choose the option that is NOT mentioned in the passage.',
    content: `Climate change is one of the most pressing issues of our time, affecting ecosystems, weather patterns, and human societies worldwide. Scientists have documented rising global temperatures, melting ice caps, and increasing frequency of extreme weather events. The primary cause is the emission of greenhouse gases, particularly carbon dioxide from burning fossil fuels.

Governments and organizations worldwide are implementing various strategies to combat climate change. These include transitioning to renewable energy sources like solar and wind power, improving energy efficiency in buildings and transportation, and developing carbon capture technologies. Additionally, reforestation efforts and sustainable agriculture practices are being promoted to absorb carbon dioxide from the atmosphere.

Individual actions also play a crucial role in addressing climate change. People can reduce their carbon footprint by using public transportation, consuming less meat, recycling, and choosing energy-efficient appliances. Education and awareness campaigns help people understand how their daily choices impact the environment.

While the challenge is significant, technological innovations and international cooperation offer hope for a sustainable future. The Paris Agreement, signed by nearly 200 countries, demonstrates global commitment to limiting temperature rise and achieving carbon neutrality by mid-century.`,
    options: [
      'Using public transportation',
      'Installing solar panels on homes',
      'Consuming less meat',
      'Choosing energy-efficient appliances'
    ],
    correctAnswer: 'Installing solar panels on homes'
  },

  // Listening Questions
  {
    id: 'ls1',
    type: 'listening',
    task: 'Listening to Problem Solving',
    question: 'What solution does the speaker recommend for the parking problem?',
    instructions: 'Listen to the conversation and choose the best answer.',
    audioUrl: '/audio/parking-problem.mp3',
    options: [
      'Build a new parking garage',
      'Implement a carpool system',
      'Use public transportation',
      'Work from home more often'
    ],
    correctAnswer: 'Implement a carpool system'
  },
  {
    id: 'ls2',
    type: 'listening',
    task: 'Listening to a News Item',
    question: 'According to the news report, what was the main cause of the traffic delays?',
    instructions: 'Listen carefully and select the correct answer.',
    audioUrl: '/audio/traffic-news.mp3',
    options: [
      'Road construction',
      'Weather conditions',
      'Traffic accident',
      'Special event'
    ],
    correctAnswer: 'Road construction'
  }
];

export const getQuestionsBySection = (section: string): TestQuestion[] => {
  return testQuestions.filter(q => q.type === section);
};

export const getQuestionById = (id: string): TestQuestion | undefined => {
  return testQuestions.find(q => q.id === id);
};
