
export interface CELPIPTask {
  id: number;
  title: string;
  description: string;
  type: string;
  prepTime: number; // in seconds
  responseTime: number; // in seconds
  instructions: string;
  imageUrl?: string;
  options?: string[];
}

export const celpipTasks: CELPIPTask[] = [
  {
    id: 1,
    title: "Practice Task",
    description: "Talk about your favorite hobby and explain why you enjoy it.",
    type: "Practice",
    prepTime: 30,
    responseTime: 60,
    instructions: "You will have 30 seconds to prepare your response and 60 seconds to record your answer. Start by describing your hobby, then explain why you enjoy it."
  },
  {
    id: 2,
    title: "Task 1: Giving Advice", 
    description: "Your friend is asking for advice about choosing between two job offers. Give your friend advice.",
    type: "CELPIP Style",
    prepTime: 30,
    responseTime: 90,
    instructions: "Your friend tells you: 'I've been offered two jobs - one pays more but requires long hours and travel, the other pays less but has better work-life balance. I'm not sure which one to choose.' You will have 30 seconds to prepare and 90 seconds to give advice."
  },
  {
    id: 3,
    title: "Task 2: Talking about Personal Experience",
    description: "Talk about a time when you had to overcome a difficult challenge.",
    type: "CELPIP Style",
    prepTime: 30,
    responseTime: 60,
    instructions: "Describe what happened and what you learned. You will have 30 seconds to prepare and 60 seconds to speak."
  },
  {
    id: 4, 
    title: "Task 3: Describing a Scene",
    description: "Describe what you see in this picture.",
    type: "CELPIP Style",
    prepTime: 30,
    responseTime: 60,
    instructions: "Talk about the people, their actions, and the location. You have 30 seconds to prepare and 60 seconds to speak.",
    imageUrl: "/images/office-scene.jpg"
  },
  {
    id: 5,
    title: "Task 4: Making Predictions", 
    description: "Look at this picture. What do you think will most probably happen next?",
    type: "CELPIP Style",
    prepTime: 30,
    responseTime: 60,
    instructions: "Give reasons for your predictions. You have 30 seconds to prepare and 60 seconds to speak.",
    imageUrl: "/images/classroom-scene.jpg"
  },
  {
    id: 6,
    title: "Task 5: Comparing and Persuading",
    description: "Your family is relocating and you're looking for a new home. Choose one option and persuade a family member.",
    type: "CELPIP Style",
    prepTime: 60,
    responseTime: 60,
    instructions: "You have 60 seconds to prepare and 60 seconds to speak.",
    options: [
      'New Downtown Townhouse - $520,000, 3 bedrooms and 1 bathroom, 1350 square feet, close to public transportation and shopping',
      'Detached Home in Quiet Neighbourhood - $485,000, 3 bedrooms and 3 bathrooms, 2000 square feet, 30 minutes from downtown, 5 minutes from shops'
    ]
  },
  {
    id: 7,
    title: "Task 6: Dealing with a Difficult Situation",
    description: "A cousin wants to stay at your place for a year, but your roommate disagrees. Choose your approach.",
    type: "CELPIP Style",
    prepTime: 60,
    responseTime: 60,
    instructions: "Choose ONE approach and explain your choice. You have 60 seconds to prepare and 60 seconds to speak.",
    options: [
      'Talk to your cousin - explain why she cannot move in',
      'Talk to your roommate - explain why your cousin should be allowed'
    ]
  },
  {
    id: 8,
    title: "Task 7: Expressing Opinions",
    description: "Should young adults pay rent to their parents if they don't move out by age 21?",
    type: "CELPIP Style",
    prepTime: 30,
    responseTime: 90,
    instructions: "Explain your reasons with specific examples. You have 30 seconds to prepare and 90 seconds to speak."
  },
  {
    id: 9,
    title: "Task 8: Describing an Unusual Situation",
    description: "You're in a furniture store and see an unusual table. Call a family member and describe it.",
    type: "CELPIP Style",
    prepTime: 30,
    responseTime: 60,
    instructions: "Provide a full and clear description and ask if you can buy it. You have 30 seconds to prepare and 60 seconds to speak.",
    imageUrl: "/images/unusual-watermelon-table.jpg"
  }
];
