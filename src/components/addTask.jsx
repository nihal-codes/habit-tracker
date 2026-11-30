import { useState } from "react";

const AddTask = ({ habits, setHabits, doneIds, toggleHabit }) => {
  const [dailyHabit, setDailyHabit] = useState("");
  const [inputBox, showInputBox] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const addNewHabit = () => {
    const text = dailyHabit.trim();
    if (!text) return;
    setHabits([...habits, { id: Date.now(), text }]);
    setDailyHabit("");
    showInputBox(false);
  };

  const startEdit = (habit) => {
    setEditingId(habit.id);
    setEditText(habit.text);
  };

  const saveEdit = () => {
    const text = editText.trim();
    if (text) {
      setHabits(
        habits.map((h) => (h.id === editingId ? { ...h, text } : h))
      );
    }
    setEditingId(null);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  return (
    <>
      {habits.map((habit) => (
        <div key={habit.id} className="grid grid-cols-4 items-center">
          {editingId === habit.id ? (
            <input
              className="border rounded"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />
          ) : (
            <p className="text-lg">{habit.text}</p>
          )}

          <input
            type="checkbox"
            checked={doneIds.includes(habit.id)}
            onChange={() => toggleHabit(habit.id)}
          />

          {editingId === habit.id ? (
            <button onClick={saveEdit}>Save</button>
          ) : (
            <button onClick={() => startEdit(habit)}>Edit</button>
          )}

          <button onClick={() => deleteHabit(habit.id)}>Delete</button>
        </div>
      ))}

      <button onClick={() => showInputBox(true)} className="border">
        +
      </button>

      {inputBox && (
        <div>
          <input
            type="text"
            className="border rounded"
            value={dailyHabit}
            onChange={(e) => setDailyHabit(e.target.value)}
          />
          <button onClick={addNewHabit}>Add</button>
        </div>
      )}
    </>
  );
};

export default AddTask;