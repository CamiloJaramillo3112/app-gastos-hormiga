const EXPENSES_KEY = 'expenses';

const mockExpenses = [
  {
    id: '1',
    valor: 4500,
    descripcion: 'Café de la mañana',
    fecha: '2026-04-20',
    categoria: 'Comida'
  },
  {
    id: '2',
    valor: 3200,
    descripcion: 'Pasaje de bus',
    fecha: '2026-04-21',
    categoria: 'Transporte'
  },
  {
    id: '3',
    valor: 6000,
    descripcion: 'Mecato en tienda',
    fecha: '2026-04-22',
    categoria: 'Snacks'
  }
];

export function getExpenses() {
  const expenses = localStorage.getItem(EXPENSES_KEY);
  return expenses ? JSON.parse(expenses) : mockExpenses;
}

export function saveExpenses(expenses) {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
}

export function createExpense(expenseData) {
  return {
    id: crypto.randomUUID(),
    valor: Number(expenseData.valor),
    descripcion: expenseData.descripcion.trim(),
    fecha: expenseData.fecha,
    categoria: expenseData.categoria
  };
}
