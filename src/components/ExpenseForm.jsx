function ExpenseForm({
    title, amount, setTitle, setAmount, addExpense,})
    {
        return (
            <div className="card">
                <h2>Add Expense</h2>

                <input type="text"
                       placeholder="Expense Name"
                       value={title}
                       onChange={(e) => setTitle(e.target.value)}
                />

                <input type="number"
                       placeholder="Amount"
                       value={amount}
                       onChange={(e) => setAmount(e.target.value)}
                />

                <button className="add-btn"
                        onClick={addExpense}
                >Add Expense
                </button>
            </div>
        );
    }

    export default ExpenseForm;