function Summary({ total }) {
    return (
        <div className="card summary">
            <h2>Total Expenses</h2>

            <h1>${total}</h1>
        </div>
    );
}

export default Summary;