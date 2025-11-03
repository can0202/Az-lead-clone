import { useState, useRef, useCallback } from 'react';

const useCountDown = (initialSeconds: number) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isCounting, setIsCounting] = useState(false); // Trạng thái đếm ngược
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startCountDown = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    setSeconds(initialSeconds); // Reset lại số giây
    setIsCounting(true); // Bắt đầu đếm ngược

    intervalRef.current = setInterval(() => {
      setSeconds((prevSeconds) => {
        if (prevSeconds <= 1) {
          clearInterval(intervalRef.current!); // Dừng khi còn 0
          setIsCounting(false); // Kết thúc đếm ngược
          return 0;
        }
        return prevSeconds - 1;
      });
    }, 1000);
  }, [initialSeconds]);

  const stopCountDown = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsCounting(false); // Dừng đếm ngược
  }, []);

  return { seconds, isCounting, startCountDown, stopCountDown };
};

export default useCountDown;
