import { createContext, useContext, useEffect, useState } from 'react';
import { createUser, findUserByDocument } from '../services/userService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authMessage, setAuthMessage] = useState('');

  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  const register = (formData) => {
    const newUser = createUser(formData);
    setAuthMessage('Registro exitoso. Ahora puedes iniciar sesión.');
    return newUser;
  };

  const login = (documento) => {
    const foundUser = findUserByDocument(documento);

    if (!foundUser) {
      setAuthMessage('No existe un usuario registrado con ese documento.');
      return false;
    }

    localStorage.setItem('currentUser', JSON.stringify(foundUser));
    setUser(foundUser);
    setAuthMessage('Inicio de sesión exitoso.');
    return true;
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    setAuthMessage('Sesión cerrada correctamente.');
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    authMessage,
    register,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }

  return context;
}
