import { useEffect } from "react";
import { useTimer } from "../hooks/useTimer";

function FocusTimer({
  selectedHabit
}) {
  const {
    seconds,
    start,
    pause,
    reset
  } = useTimer(25);

  useEffect(() => {
    if (seconds === 0 && selectedHabit) {
      alert(`Focus session for ${selectedHabit.title} is over!`);
    }
  }, [seconds, selectedHabit]);

  return (
    <div>
      <h3>
        {selectedHabit
          ? selectedHabit.title
          : "Select a habit first."}
      </h3>

      <h1>{seconds}</h1>

      <button onClick={start}>
        start
      </button>

      <button onClick={pause}>
        pause
      </button>

      <button onClick={reset}>
        reset
      </button>
    </div>
  );
}

export default FocusTimer;