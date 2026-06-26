function ExpenseList({expenses, deleteExpense,}){
    return (
        <div className="card">
            <h2>Expenses</h2>

            {expenses.map((expense)=> (
                <div className="expense-item"
                     key={expense.id}
                >
                    <div>
                        <h4>{expense.title}</h4>
                        <p>${expense.amount}</p>
                    </div>

                    <button className="delete-btn" onClick={() => deleteExpense(expense.id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default ExpenseList;