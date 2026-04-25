const USERS_KEY = 'users';

export function getUsers() {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function createUser(userData) {
  const users = getUsers();
  const existingUser = users.find((user) => user.documento === userData.documento);

  if (existingUser) {
    throw new Error('Ya existe un usuario registrado con ese documento.');
  }

  const newUser = {
    id: crypto.randomUUID(),
    nombres: userData.nombres.trim(),
    tipoDocumento: userData.tipoDocumento,
    documento: userData.documento.trim(),
    edad: Number(userData.edad)
  };

  saveUsers([...users, newUser]);
  return newUser;
}

export function findUserByDocument(documento) {
  const users = getUsers();
  return users.find((user) => user.documento === documento.trim());
}
