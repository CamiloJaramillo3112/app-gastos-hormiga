import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="hero">
      <div className="hero__content">
        <span className="eyebrow">Proyecto Integrador</span>
        <h1>App Gastos Hormiga</h1>
        <p>
          Controla pequeños gastos diarios, registra categorías y protege tu información financiera con acceso privado.
        </p>

        <div className="hero__actions">
          {isAuthenticated ? (
            <Link className="button" to="/dashboard">Ir al Dashboard</Link>
          ) : (
            <>
              <Link className="button" to="/register">Crear cuenta</Link>
              <Link className="button button--secondary" to="/login">Iniciar sesión</Link>
            </>
          )}
        </div>
      </div>

      <div className="hero__card">
        <h2>Segundo avance</h2>
        <ul>
          <li>React modularizado por páginas y componentes.</li>
          <li>Flujo de datos mediante Props y Context.</li>
          <li>Rutas dinámicas y protegidas.</li>
          <li>Mocks centralizados en services.</li>
        </ul>
      </div>
    </section>
  );
}

export default Home;
