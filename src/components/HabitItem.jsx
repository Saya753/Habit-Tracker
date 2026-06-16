function HabitItem({
  habit,
  toggleHabit,
  deleteHabit
}) {
  return (
    <div className="habit-item">
      <input
        type="checkbox"
        checked={habit.completed}
        onChange={() =>
          toggleHabit(habit.id)
        }
      />

      <span
        style={{
          textDecoration:
            habit.completed
              ? "line-through"
              : "none"
        }}
      >
        {habit.title}
      </span>

      <button
        onClick={() =>
          deleteHabit(habit.id)
        }
      >
        Delete
      </button>
    </div>
  );
}

export default HabitItem;