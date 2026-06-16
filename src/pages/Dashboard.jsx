import { useState } from "react";
import FocusTimer from "../components/FocusTimer";
import StatusBar from "../components/StatusBar";

function Dashboard({ habits }) {
  const [selectedHabit, setSelectedHabit] =
    useState(null);

  const doneCount =
    habits.filter(
      h => h.completed
    ).length;

  return (
    <div className="page">
      <FocusTimer
        selectedHabit={selectedHabit}
      />

      <h2>
        Select Habit
      </h2>

      {habits.map(habit => (
        <button
          key={habit.id}
          onClick={() =>
            setSelectedHabit(habit)
          }
        >
          {habit.title}
        </button>
      ))}

      <StatusBar
        done={doneCount}
        total={habits.length}
      />
    </div>
  );
}

export default Dashboard;