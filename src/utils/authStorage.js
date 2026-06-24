const STORAGE_KEY = 'fm_users';

// Demo fallback credentials, kept from the original prototype.
export const DEMO_CREDENTIALS = {
  email: 'vendor@foodmatrix.com',
  password: '123456',
};

export function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function findUser(email, password) {
  return getUsers().find((user) => user.email === email && user.password === password);
}

export function emailExists(email) {
  return getUsers().some((user) => user.email === email);
}

export function saveUser(user) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}
