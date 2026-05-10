// import { createContext, useContext, useState } from 'react';
// import authService from '../services/authService';

// export const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem('user'));
//     } catch {
//       return null;
//     }
//   });

//   const login = async (email, password) => {
//     await authService.login({ email, password });
//     const userData = { email };
//     setUser(userData);
//     localStorage.setItem('user', JSON.stringify(userData));
//     return userData;
//   };

//   const setUserWithId = (id, email) => {
//     const userData = { id, email };
//     setUser(userData);
//     localStorage.setItem('user', JSON.stringify(userData));
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('user');
//   };

//   return (
//     <AuthContext.Provider
//       value={{ user, login, setUserWithId, logout, isLoggedIn: !!user }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   return useContext(AuthContext);
// }


import { createContext, useContext, useState } from 'react';
import authService from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  });

  const login = async (email, password) => {
    const response = await authService.login({ email, password });

    const userData = {
      id: response.id,
      email: response.email,
    };

    localStorage.setItem('token', response.token);
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));

    return userData;
  };

  const setUserWithId = (id, email, firstName = '', lastName = '') => {
    const userData = { id, email, firstName, lastName };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider
      value={{ user, login, setUserWithId, logout, isLoggedIn: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}