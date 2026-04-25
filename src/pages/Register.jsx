import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const initialForm = {
  nombres: '',
  tipoDocumento: '',
  documento: '',
  edad: ''
};

function Register() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.nombres || !form.tipoDocumento || !form.documento || !form.edad) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    if (Number(form.edad) < 1) {
      setError('La edad debe ser válida.');
      return;
    }

    try {
      register(form);
      setForm(initialForm);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="page page--center">
      <form className="card form" onSubmit={handleSubmit}>
        <h1>Registro de usuario</h1>
        <p>Crea tu perfil para que la aplicación reconozca tus datos.</p>

        {error && <p className="alert alert--error">{error}</p>}

        <label>
          Nombres
          <input
            type="text"
            name="nombres"
            placeholder="Ej: Roberto Glandez"
            value={form.nombres}
            onChange={handleChange}
          />
        </label>

        <label>
          Tipo de documento
          <select name="tipoDocumento" value={form.tipoDocumento} onChange={handleChange}>
            <option value="">Selecciona una opción</option>
            <option value="CC">Cédula de ciudadanía</option>
            <option value="TI">Tarjeta de identidad</option>
            <option value="CE">Cédula de extranjería</option>
            <option value="PAS">Pasaporte</option>
          </select>
        </label>

        <label>
          Documento
          <input
            type="text"
            name="documento"
            placeholder="Número de documento"
            value={form.documento}
            onChange={handleChange}
          />
        </label>

        <label>
          Edad
          <input
            type="number"
            name="edad"
            placeholder="Edad"
            value={form.edad}
            onChange={handleChange}
          />
        </label>

        <button className="button" type="submit">Registrarme</button>
        <p className="form__footer">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
    </section>
  );
}

export default Register;
