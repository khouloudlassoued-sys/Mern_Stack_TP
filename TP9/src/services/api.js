import axios from 'axios';
import { logout } from '../redux/authSlice';
// TP8 : importer le store Redux
import { store } from '../redux/store';

// Créer une instance Axios pour communiquer avec TP4
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
});

// Intercepter les requêtes avant leur envoi
api.interceptors.request.use((config) => {

    // Récupérer le token depuis Redux ou localStorage
    const token = store.getState().auth.token
        || localStorage.getItem('token');

    // Si un token existe, l'ajouter à la requête
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    // Retourner la configuration de la requête
    return config;
});



// Intercepteur de réponse
api.interceptors.response.use(

    // Si la requête réussit
    (response) => response,

    // Si la requête échoue
    (error) => {

        if (
            error.response?.status === 401 &&
            store.getState().auth.token
        ) {

            // Supprimer la session
            store.dispatch(logout());

            // Rediriger vers Login
            window.location.href = '/login';
        }

        return Promise.reject(error);
    }
);

// Exporter l'instance Axios
export default api;