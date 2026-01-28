
import { TestStep } from './types';
import { setupSteps } from './sections/setupSteps';
import { listeningSteps } from './sections/listeningSteps';
import { readingSteps } from './sections/readingSteps';
import { writingSteps } from './sections/writingSteps';
import { speakingSteps } from './sections/speakingSteps';

export * from './types';

export const fullTestSteps: TestStep[] = [
  ...setupSteps,
  ...listeningSteps,
  ...readingSteps,
  ...writingSteps,
  ...speakingSteps
];

export const getTestStepById = (id: number): TestStep | undefined => {
  return fullTestSteps.find(step => step.id === id);
};

export const getTestStepsBySection = (section: string): TestStep[] => {
  return fullTestSteps.filter(step => step.section === section);
};

export const getTotalTestSteps = (): number => {
  return fullTestSteps.length;
};
