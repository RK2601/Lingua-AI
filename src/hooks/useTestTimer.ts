
import { useRef, useEffect } from 'react';

export const useTestTimer = (
  timeRemaining: number,
  setTimeRemaining: (value: number | ((prev: number) => number)) => void,
  onTimeUp: () => void
) => {
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isActiveRef = useRef(false);
  const isPausedRef = useRef(false);

  const startTimer = (duration: number) => {
    console.log('Starting timer with duration:', duration);
    
    // Clear any existing timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    setTimeRemaining(duration);
    isActiveRef.current = true;
    
    timerRef.current = setInterval(() => {
      if (!isActiveRef.current || isPausedRef.current) return;
      
      setTimeRemaining(prev => {
        const newTime = prev - 1;
        console.log('Timer tick:', newTime);
        
        if (newTime <= 0) {
          console.log('Timer finished');
          isActiveRef.current = false;
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
          onTimeUp();
          return 0;
        }
        return newTime;
      });
    }, 1000);
  };

  const stopTimer = () => {
    console.log('Stopping timer');
    isActiveRef.current = false;
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      isPausedRef.current = document.hidden;
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      console.log('Cleaning up timer');
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      stopTimer();
    };
  }, []);

  return { startTimer, stopTimer };
};

export const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};
