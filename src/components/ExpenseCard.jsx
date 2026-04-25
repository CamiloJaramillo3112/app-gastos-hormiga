function ExpenseCard({ expense }) {
  return (
    <article className="expense-card">
      <div>
        <h3>{expense.descripcion}</h3>
        <p>{expense.categoria} · {expense.fecha}</p>
      </div>
      <strong>${Number(expense.valor).toLocaleString('es-CO')}</strong>
    </article>
  );
}

export default ExpenseCard;
