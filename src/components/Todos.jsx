import { useState, useEffect } from "react";
import { syncNotifications } from "../notifications";

const parse = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const daysLeft = (dueStr) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((parse(dueStr) - today) / 86400000);
};

const label = (n) => {
  if (n < 0) return `overdue by ${-n}d`;
  if (n === 0) return "due today";
  if (n === 1) return "1 day left";
  return `${n} days left`;
};

const pretty = (s) =>
  parse(s).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

const Todos = () => {
  const [todos, setTodos] = useState(
    () => JSON.parse(localStorage.getItem("todos")) || []
  );
  const [text, setText] = useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    syncNotifications(todos);
  }, [todos]);

  const addTodo = () => {
    const t = text.trim();
    if (!t || !dueDate) return;
    setTodos([...todos, { id: Date.now(), text: t, dueDate, done: false }]);
    setText("");
    setDueDate("");
  };

  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  // pending first, then by nearest due date
  const sorted = [...todos].sort(
    (a, b) => a.done - b.done || a.dueDate.localeCompare(b.dueDate)
  );
  const pendingCount = todos.filter((t) => !t.done).length;

  return (
    <>
      <div className="panel">
        <div className="section-title">new task</div>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            className="input tx-desc"
            placeholder="what needs doing?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />
          <input
            type="date"
            className="input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <button className="btn btn-accent mt-3" onClick={addTodo}>
          add
        </button>
      </div>

      <div className="panel">
        <div className="section-title">todo [{pendingCount} pending]</div>

        {todos.length === 0 && <p className="tx-meta">nothing to do yet_</p>}

        {sorted.map((t) => {
          const n = daysLeft(t.dueDate);
          const urgency = t.done ? "" : n < 0 ? "expense" : n <= 3 ? "warn" : "";
          return (
            <div key={t.id} className="todo-row">
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTodo(t.id)}
              />
              <div className="flex-1">
                <p className={t.done ? "habit-done" : ""}>{t.text}</p>
                <p className={`tx-meta ${urgency}`}>
                  {pretty(t.dueDate)}
                  {!t.done && ` · ${label(n)}`}
                </p>
              </div>
              <button className="btn btn-danger" onClick={() => deleteTodo(t.id)}>
                del
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Todos;