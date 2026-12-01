import { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import AddTask from "./components/addTask";
import Transactions from "./components/addTransaction";

// Local-time key like "2026-12-01"
const dateKey = (d) => d.toLocaleDateString("en-CA");

const App = () => {
  const [section, setSection] = useState("habits");
  const [value, onChange] = useState(new Date());

  const [theme, setTheme] = useState(
    () =>
      localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark")
  );

  const [habits, setHabits] = useState(
    () => JSON.parse(localStorage.getItem("habit")) || []
  );
  const [log, setLog] = useState(
    () => JSON.parse(localStorage.getItem("log")) || {}
  );

  // first day the app was used, so earlier days don't show 💀
  const [startDate] = useState(() => {
    let s = localStorage.getItem("startDate");
    if (!s) {
      s = dateKey(new Date());
      localStorage.setItem("startDate", s);
    }
    return s;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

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

    if (date.getDay() === 0) return null;

    const key = dateKey(date);
    const done = log[key] || [];
    const allDone =
      habits.length > 0 && habits.every((h) => done.includes(h.id));
    if (allDone) return <div>⭐</div>;

    if (key >= startDate && key < dateKey(new Date())) return <div>💀</div>;

    return null;
  };

  return (
    <div className="app">
      <div className="flex justify-between items-center">
        <h1 className="text-xl" style={{ color: "var(--accent)" }}>
          &gt; tracker_
        </h1>
        <button
          className="btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "light" : "dark"}
        </button>
      </div>

      <div className="tabs">
        <button
          className={`btn ${section === "habits" ? "tab-active" : ""}`}
          onClick={() => setSection("habits")}
        >
          habits
        </button>
        <button
          className={`btn ${section === "transactions" ? "tab-active" : ""}`}
          onClick={() => setSection("transactions")}
        >
          transactions
        </button>
      </div>

      {section === "habits" ? (
        <>
          <div style={{ marginTop: 16 }}>
            <Calendar
              onChange={onChange}
              value={value}
              tileContent={tileContent}
              tileClassName={({ date, view }) =>
                view === "month" && date.getDay() === 0 ? "rest-day" : null
              }
            />
          </div>
          <AddTask
            habits={habits}
            setHabits={setHabits}
            doneIds={log[dateKey(value)] || []}
            toggleHabit={toggleHabit}
          />
        </>
      ) : (
        <Transactions />
      )}
    </div>
  );
};

export default App;