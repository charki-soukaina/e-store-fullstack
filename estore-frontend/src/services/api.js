import axios from 'axios';

// =============================================
// Configuration de base pour toutes les requêtes
// vers le backend Spring Boot
// =============================================

// ⚠️ IMPORTANT : Change le port si nécessaire
// Vérifie dans : backend/src/main/resources/application.properties
// Cherche la ligne : server.port=XXXX
const BASE_URL = 'http://localhost:8084/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// =============================================
// Intercepteur : ajoute le token JWT à chaque requête
// si l'utilisateur est connecté
// =============================================
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// =============================================
// Intercepteur : gestion des erreurs globales
// - 401 : token expiré → redirection vers /login
// - 403 : accès interdit
// - 500 : erreur serveur
// =============================================
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }

      if (status === 403) {
        console.error('Accès interdit.');
      }

      if (status === 500) {
        console.error('Erreur interne du serveur.');
      }
    }
    return Promise.reject(error);
  }
);

export default api;