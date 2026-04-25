import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="page page--center">
      <article className="card text-center">
        <h1>404</h1>
        <p>La página que buscas no existe.</p>
        <Link className="button" to="/">Volver al inicio</Link>
      </article>
    </section>
  );
}

export default NotFound;
