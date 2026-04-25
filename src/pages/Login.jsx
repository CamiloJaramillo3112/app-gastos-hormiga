import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Login() {
  const [documento, setDocumento] = useState('');
  const [error, setError] = useState('');
  const { login, authMessage } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!documento.trim()) {
      setError('Debes ingresar tu número de documento.');
      return;
    }

    const success = login(documento);

    if (!success) {
      setError('Documento no encontrado. Regístrate antes de iniciar sesión.');
      return;
    }

    setError('');
    navigate(location.state?.from || '/dashboard');
  };

  return (
    <section className="page page--center">
      <form className="card form" onSubmit={handleSubmit}>
        <h1>Inicio de sesión</h1>
        <p>Ingresa con tu número de documento registrado.</p>

        {authMessage && !error && <p className="alert alert--success">{authMessage}</p>}
        {error && <p className="alert alert--error">{error}</p>}

        <label>
          Documento
          <input
            type="text"
            placeholder="Número de documento"
            value={documento}
            onChange={(event) => setDocumento(event.target.value)}
          />
        </label>

        <button className="button" type="submit">Ingresar</button>
        <p className="form__footer">
          ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </form>
    </section>
  );
}

export default Login;
