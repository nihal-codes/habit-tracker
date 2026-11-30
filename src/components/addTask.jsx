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
      setHabits(habits.map((h) => (h.id === editingId ? { ...h, text } : h)));
    }
    setEditingId(null);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  const doneCount = habits.filter((h) => doneIds.includes(h.id)).length;

  return (
    <div className="panel">
      <div className="flex justify-between section-title">
        <span>habits</span>
        <span>
          [{doneCount}/{habits.length}]
        </span>
      </div>

      {habits.length === 0 && (
        <p className="section-title">no habits yet. add one below_</p>
      )}

      {habits.map((habit) => {
        const done = doneIds.includes(habit.id);
        const editing = editingId === habit.id;
        return (
          <div key={habit.id} className="habit-row">
            <input
              type="checkbox"
              checked={done}
              onChange={() => toggleHabit(habit.id)}
            />

            {editing ? (
              <input
                className="input flex-1"
                value={editText}
                autoFocus
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && saveEdit()}
              />
            ) : (
              <span className={`flex-1 ${done ? "habit-done" : ""}`}>
                {habit.text}
              </span>
            )}

            {editing ? (
              <button className="btn btn-accent" onClick={saveEdit}>
                save
              </button>
            ) : (
              <button className="btn" onClick={() => startEdit(habit)}>
                edit
              </button>
            )}
            <button className="btn btn-danger" onClick={() => deleteHabit(habit.id)}>
              del
            </button>
          </div>
        );
      })}

      {inputBox ? (
        <div className="flex gap-2 mt-3">
          <input
            className="input flex-1"
            placeholder="new habit..."
            value={dailyHabit}
            autoFocus
            onChange={(e) => setDailyHabit(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addNewHabit()}
          />
          <button className="btn btn-accent" onClick={addNewHabit}>
            add
          </button>
          <button className="btn" onClick={() => showInputBox(false)}>
            x
          </button>
        </div>
      ) : (
        <button className="btn btn-accent mt-3" onClick={() => showInputBox(true)}>
          + new habit
        </button>
      )}
    </div>
  );
};

export default AddTask;