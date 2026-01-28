
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type TestType = 'general' | 'general-ls';

interface TestTypeContextProps {
  testType: TestType | null;
  selectTestType: (type: TestType) => void;
  clearTestType: () => void;
}

const TestTypeContext = createContext<TestTypeContextProps | undefined>(undefined);

export const TestTypeProvider = ({ children }: { children: ReactNode }) => {
  const [testType, setTestType] = useState<TestType | null>(null);

  useEffect(() => {
    const storedType = localStorage.getItem('celpipTestType') as TestType | null;
    if (storedType) {
      setTestType(storedType);
    }
  }, []);

  const selectTestType = (type: TestType) => {
    localStorage.setItem('celpipTestType', type);
    setTestType(type);
  };

  const clearTestType = () => {
    localStorage.removeItem('celpipTestType');
    setTestType(null);
  };

  return (
    <TestTypeContext.Provider value={{ testType, selectTestType, clearTestType }}>
      {children}
    </TestTypeContext.Provider>
  );
};

export const useTestType = () => {
  const context = useContext(TestTypeContext);
  if (context === undefined) {
    throw new Error('useTestType must be used within a TestTypeProvider');
  }
  return context;
};
