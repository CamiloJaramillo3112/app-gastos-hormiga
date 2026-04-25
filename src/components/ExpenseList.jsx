import ExpenseCard from './ExpenseCard.jsx';

function ExpenseList({ expenses }) {
  if (expenses.length === 0) {
    return <p className="empty-state">Todavía no tienes gastos registrados.</p>;
  }

  return (
    <section className="expense-list">
      {expenses.map((expense) => (
        <ExpenseCard key={expense.id} expense={expense} />
      ))}
    </section>
  );
}

export default ExpenseList;
