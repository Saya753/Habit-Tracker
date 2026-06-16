import HabitItem from "./HabitItem";

function HabitList({
  habits,
  toggleHabit,
  deleteHabit
}) {
  if (habits.length === 0) {
    return (
      <p>
        No habit yet.
      </p>
    );
  }

  return (
    <>
      {habits.map(habit => (
        <HabitItem
          key={habit.id}
          habit={habit}
          toggleHabit={toggleHabit}
          deleteHabit={deleteHabit}
        />
      ))}
    </>
  );
}

export default HabitList;