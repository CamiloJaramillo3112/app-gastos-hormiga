import { useMemo, useState } from 'react';
import ExpenseForm from '../components/ExpenseForm.jsx';
import ExpenseList from '../components/ExpenseList.jsx';
import { createExpense, getExpenses, saveExpenses } from '../services/expenseService.js';

function Dashboard() {
  const [expenses, setExpenses] = useState(getExpenses);

  const totalExpenses = useMemo(() => {
    return expenses.reduce((total, expense) => total + Number(expense.valor), 0);
  }, [expenses]);

  const handleAddExpense = (expenseData) => {
    const newExpense = createExpense(expenseData);
    const updatedExpenses = [newExpense, ...expenses];
    setExpenses(updatedExpenses);
    saveExpenses(updatedExpenses);
  };

  return (
    <section className="dashboard">
      <div className="dashboard__header">
        <div>
          <span className="eyebrow">Área privada</span>
          <h1>Panel de gastos</h1>
          <p>Registra y visualiza tus gastos hormiga de manera inmediata.</p>
        </div>

        <article className="total-card">
          <span>Total registrado</span>
          <strong>${totalExpenses.toLocaleString('es-CO')}</strong>
        </article>
      </div>

      <div className="dashboard__grid">
        <ExpenseForm onAddExpense={handleAddExpense} />

        <section className="card">
          <div className="section-title">
            <h2>Listado de gastos</h2>
            <span>{expenses.length} registros</span>
          </div>
          <ExpenseList expenses={expenses} />
        </section>
      </div>
    </section>
  );
}

export default Dashboard;
