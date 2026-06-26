import { useState } from "react";

import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const [expenses, setExpenses] = useState([]);

  const [filter, setFilter] = useState("all");

  const addExpense = () => {
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id)
  );
  };

  const filteredExpenses = filter === "above20" ? expenses.filter((expense) => expense.amount > 20) : expenses;

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount, 0 );


  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <ExpenseForm title={title}
                   amount={amount}
                   setTitle={setTitle}
                   setAmount={setAmount}
                   addExpense={addExpense}
      />

      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("above20")}>
          Above $20
        </button>
      </div>

      <Summary total={total} />

      <ExpenseList expenses={filteredExpenses}
                   deleteExpense={deleteExpense}
      />
    </div>
  );
}

export default App;