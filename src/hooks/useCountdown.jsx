import { useState, useEffect, useCallback } from 'react';

const useCountdown = (targetDate, targetTime = '00:00') => {
  const calculateTimeLeft = useCallback(() => {
    const target = new Date(targetDate);
    const [hours, minutes] = targetTime.split(':');
    target.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    const now = new Date();
    const difference = target - now;

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isExpired: true,
        total: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isExpired: false,
      total: difference,
    };
  }, [targetDate, targetTime]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  // Format time with leading zeros
  const formatTime = (value) => String(value).padStart(2, '0');

  return {
    ...timeLeft,
    formatted: {
      days: formatTime(timeLeft.days),
      hours: formatTime(timeLeft.hours),
      minutes: formatTime(timeLeft.minutes),
      seconds: formatTime(timeLeft.seconds),
    },
  };
};

export default useCountdown;
