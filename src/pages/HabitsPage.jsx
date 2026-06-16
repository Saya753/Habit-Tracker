import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";
import StatusBar from "../components/StatusBar";

function HabitsPage({
  habits,
  setHabits
}) {
  const addHabit = title => {
    const newHabit = {
      id: Date.now(),
      title,
      completed: false
    };

    setHabits(prev => [
      ...prev,
      newHabit
    ]);
  };

  const toggleHabit = id => {
    setHabits(prev =>
      prev.map(h =>
        h.id === id
          ? {
              ...h,
              completed:
                !h.completed
            }
          : h
      )
    );
  };

  const deleteHabit = id => {
    setHabits(prev =>
      prev.filter(
        h => h.id !== id
      )
    );
  };

  const doneCount =
    habits.filter(
      h => h.completed
    ).length;

  return (
    <div className="page">
      <HabitForm
        addHabit={addHabit}
      />

      <HabitList
        habits={habits}
        toggleHabit={toggleHabit}
        deleteHabit={deleteHabit}
      />

      <StatusBar
        done={doneCount}
        total={habits.length}
      />
    </div>
  );
}

export default HabitsPage;