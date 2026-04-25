import { useAuth } from '../context/AuthContext.jsx';

function Profile() {
  const { user } = useAuth();

  return (
    <section className="page page--center">
      <article className="card profile-card">
        <span className="eyebrow">Información privada</span>
        <h1>Perfil de usuario</h1>
        <div className="profile-list">
          <p><strong>Nombres:</strong> {user.nombres}</p>
          <p><strong>Tipo de documento:</strong> {user.tipoDocumento}</p>
          <p><strong>Documento:</strong> {user.documento}</p>
          <p><strong>Edad:</strong> {user.edad}</p>
        </div>
      </article>
    </section>
  );
}

export default Profile;
