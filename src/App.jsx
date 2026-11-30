import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import AddTask from "./components/addTask";

// Local-time key like "2026-12-01"
const dateKey = (d) => d.toLocaleDateString("en-CA");

const App = () => {
  const [value, onChange] = useState(new Date());
  const [habits, setHabits] = useState(
    () => JSON.parse(localStorage.getItem("habit")) || []
  );
  const [log, setLog] = useState(
    () => JSON.parse(localStorage.getItem("log")) || {}
  );

  useEffect(() => {
    localStorage.setItem("habit", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("log", JSON.stringify(log));
  }, [log]);

  // tick/untick a habit for the currently selected day
  const toggleHabit = (habitId) => {
    const key = dateKey(value);
    const done = log[key] || [];
    const updated = done.includes(habitId)
      ? done.filter((id) => id !== habitId)
      : [...done, habitId];
    setLog({ ...log, [key]: updated });
  };

  const tileContent = ({ date, view }) => {
    if (view !== "month") return null;

    const done = log[dateKey(date)] || [];
    const allDone =
      habits.length > 0 && habits.every((h) => done.includes(h.id));
    if (allDone) return <div>⭐</div>;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) return <div>💀</div>;

    return null; // today/future: nothing yet
  };

  return (
    <div>
      <Calendar onChange={onChange} value={value} tileContent={tileContent} />
      <AddTask
        habits={habits}
        setHabits={setHabits}
        doneIds={log[dateKey(value)] || []}
        toggleHabit={toggleHabit}
      />
    </div>
  );
};

export default App;