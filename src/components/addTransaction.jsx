import { useState, useEffect } from "react";

const emptyForm = { amount: "", description: "", type: "expense" };

const Transactions = () => {
  const [transactions, setTransactions] = useState(
    () => JSON.parse(localStorage.getItem("transactions")) || []
  );
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const isValid = (f) => Number(f.amount) > 0 && f.description.trim() !== "";

  const handleSubmit = () => {
    if (!isValid(form)) return;

    if (editingId) {
      setTransactions(
        transactions.map((t) =>
          t.id === editingId
            ? {
                ...t,
                amount: Number(form.amount),
                description: form.description.trim(),
                type: form.type,
                updatedAt: new Date().toISOString(),
              }
            : t
        )
      );
      setEditingId(null);
    } else {
      setTransactions([
        ...transactions,
        {
          id: Date.now(),
          amount: Number(form.amount),
          description: form.description.trim(),
          type: form.type,
          createdAt: new Date().toISOString(),
        },
      ]);
    }
    setForm(emptyForm);
  };

  const startEdit = (t) => {
    setEditingId(t.id);
    setForm({
      amount: String(t.amount),
      description: t.description,
      type: t.type,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  // sum in paise (integers) to avoid floating-point drift
  const sumOf = (type) =>
    transactions
      .filter((t) => t.type === type)
      .reduce((acc, t) => acc + Math.round(t.amount * 100), 0) / 100;

  const income = sumOf("income");
  const expense = sumOf("expense");
  const balance = (Math.round(income * 100) - Math.round(expense * 100)) / 100;

  const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <>
      <div className="panel">
        <div className="section-title">summary</div>
        <div className="summary">
          <div>
            <p>income</p>
            <p className="income">{fmt(income)}</p>
          </div>
          <div>
            <p>expense</p>
            <p className="expense">{fmt(expense)}</p>
          </div>
          <div>
            <p>balance</p>
            <p>{fmt(balance)}</p>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="section-title">
          {editingId ? "edit transaction" : "new transaction"}
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            className="input"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="expense">expense</option>
            <option value="income">income</option>
          </select>

          <input
            type="number"
            inputMode="decimal"
            className="input"
            style={{ width: "110px" }}
            placeholder="amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <input
            type="text"
            className="input tx-desc"
            placeholder="description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
        </div>

        <div className="flex gap-2 mt-3">
          <button className="btn btn-accent" onClick={handleSubmit}>
            {editingId ? "update" : "add"}
          </button>
          {editingId && (
            <button className="btn" onClick={cancelEdit}>
              cancel
            </button>
          )}
        </div>
      </div>

      <div className="panel">
        <div className="section-title">history [{transactions.length}]</div>

        {transactions.length === 0 && (
          <p className="tx-meta">no transactions yet_</p>
        )}

        {[...transactions].reverse().map((t) => (
          <div key={t.id} className="tx-row">
            <div className="flex-1">
              <p>{t.description}</p>
              <p className="tx-meta">
                {new Date(t.createdAt).toLocaleString("en-IN")}
                {t.updatedAt && " · edited"}
              </p>
            </div>
            <p className={`tx-amount ${t.type === "income" ? "income" : "expense"}`}>
              {t.type === "income" ? "+" : "-"}₹{t.amount}
            </p>
            <button className="btn" onClick={() => startEdit(t)}>
              edit
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Transactions;