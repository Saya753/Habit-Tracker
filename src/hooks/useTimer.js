import { useState, useEffect } from "react";

export function useTimer(initialSeconds = 25) {
  const [seconds, setSeconds] =
    useState(initialSeconds);

  const [isRunning, setIsRunning] =
    useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(prev => prev - 1);
      }, 1000);
    }

    if (seconds === 0) {
      setIsRunning(false);
    }

    return () => {
      clearInterval(interval);
    };
  }, [isRunning, seconds]);

  const start = () => {
    setIsRunning(true);
  };

  const pause = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setSeconds(initialSeconds);
    setIsRunning(false);
  };

  return {
    seconds,
    isRunning,
    start,
    pause,
    reset
  };
}