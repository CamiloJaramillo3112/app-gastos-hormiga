import { useState } from 'react';

const initialForm = {
  valor: '',
  descripcion: '',
  fecha: '',
  categoria: ''
};

function ExpenseForm({ onAddExpense }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.valor || !form.descripcion || !form.fecha || !form.categoria) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    if (Number(form.valor) <= 0) {
      setError('El valor del gasto debe ser mayor que cero.');
      return;
    }

    onAddExpense(form);
    setForm(initialForm);
    setError('');
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Registrar gasto hormiga</h2>

      {error && <p className="alert alert--error">{error}</p>}

      <label>
        Valor
        <input
          type="number"
          name="valor"
          placeholder="Ej: 4500"
          value={form.valor}
          onChange={handleChange}
        />
      </label>

      <label>
        Descripción
        <input
          type="text"
          name="descripcion"
          placeholder="Ej: Café"
          value={form.descripcion}
          onChange={handleChange}
        />
      </label>

      <label>
        Fecha
        <input type="date" name="fecha" value={form.fecha} onChange={handleChange} />
      </label>

      <label>
        Categoría
        <select name="categoria" value={form.categoria} onChange={handleChange}>
          <option value="">Selecciona una categoría</option>
          <option value="Comida">Comida</option>
          <option value="Transporte">Transporte</option>
          <option value="Snacks">Snacks</option>
          <option value="Entretenimiento">Entretenimiento</option>
          <option value="Otros">Otros</option>
        </select>
      </label>

      <button className="button" type="submit">
        Guardar gasto
      </button>
    </form>
  );
}

export default ExpenseForm;
