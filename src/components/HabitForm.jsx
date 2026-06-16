import { useState } from "react";

function HabitForm({ addHabit }) {
  const [title, setTitle] =
    useState("");

  const submitHandler = e => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    addHabit(title);

    setTitle("");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        value={title}
        onChange={e =>
          setTitle(e.target.value)
        }
        placeholder="Habit Name"
      />

      <button>
        Add
      </button>
    </form>
  );
}

export default HabitForm;