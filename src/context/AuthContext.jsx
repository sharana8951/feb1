import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'netflix_users';

function getUsers() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (_) {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const lastEmail = localStorage.getItem('netflix_last_email');
    const users = getUsers();
    if (lastEmail && users[lastEmail]) {
      setUser(users[lastEmail]);
    }
    setReady(true);
  }, []);

  const register = (email, password, name) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = getUsers();
    if (users[normalizedEmail]) return { ok: false, error: 'This email is already registered. Sign in instead.' };
    const newUser = { email: normalizedEmail, name: (name || email).trim() || normalizedEmail.split('@')[0], createdAt: Date.now() };
    users[normalizedEmail] = newUser;
    saveUsers(users);
    localStorage.setItem('netflix_last_email', normalizedEmail);
    setUser(newUser);
    return { ok: true };
  };

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = getUsers();
    const found = users[normalizedEmail];
    if (!found) return { ok: false, error: 'No account with this email. Please sign up first.' };
    localStorage.setItem('netflix_last_email', normalizedEmail);
    setUser(found);
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, ready, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
