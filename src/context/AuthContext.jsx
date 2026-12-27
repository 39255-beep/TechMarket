import { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';

const AuthContext = createContext(null);

const demoUser = {
  id: 1,
  name: 'Айгерим Нурланова',
  email: 'demo@shop.kz',
  password: '123456',
  city: 'Алматы',
  gender: 'female',
};

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage('techmarket-users', [demoUser]);
  const [user, setUser] = useLocalStorage('techmarket-user', null);

  function login(email, password) {
    const found = users.find((item) => item.email === email.trim().toLowerCase());
    if (!found || found.password !== password) return false;

    setUser(found);
    return true;
  }

  function register(data) {
    const email = data.email.trim().toLowerCase();
    if (users.some((item) => item.email === email)) return false;

    const newUser = {
      id: Date.now(),
      name: data.name.trim(),
      email,
      password: data.password,
      city: data.city,
      gender: data.gender,
    };
    setUsers([...users, newUser]);
    setUser(newUser);
    return true;
  }

  function logout() {
    setUser(null);
  }

  function updateUser(changes) {
    const updated = { ...user, ...changes };
    setUser(updated);
    setUsers(users.map((item) => (item.id === updated.id ? updated : item)));
  }

  const value = { user, isAuthenticated: user !== null, login, register, logout, updateUser };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
