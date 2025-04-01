import { calculateCountdown } from '@/utils/time';
import { useEffect, useState } from 'react';

export interface CountdownProps {
  currentTimestamp: number;
  endTimestamp: number;
  onComplete?: () => void;
}

export const Countdown = ({
  currentTimestamp,
  endTimestamp,
  onComplete,
}: CountdownProps) => {
  const [countdown, setCountdown] = useState(() =>
    calculateCountdown(currentTimestamp, endTimestamp),
  );

  useEffect(() => {
    const updateCountdown = () => {
      const now = Math.floor(Date.now() / 1000);
      const newCountdown = calculateCountdown(now, endTimestamp);
      setCountdown(newCountdown);

      if (now >= endTimestamp && onComplete) {
        onComplete();
        return true;
      }
      return false;
    };

    const isComplete = updateCountdown();
    if (isComplete) return;

    const timer = setInterval(() => {
      const isComplete = updateCountdown();
      if (isComplete) {
        clearInterval(timer);
      }
    }, 60000);

    return () => clearInterval(timer);
  }, [endTimestamp, onComplete]);

  return (
    <>
      {countdown.days}
      <div className="text-secondary font-medium">d</div>
      &nbsp;:&nbsp;{countdown.hours}
      <div className="text-secondary font-medium">h</div>
      &nbsp;:&nbsp;{countdown.minutes}
      <div className="text-secondary font-medium">m</div>
    </>
  );
};
