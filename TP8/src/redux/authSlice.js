import { createSlice } from '@reduxjs/toolkit';

// 1. Récupérer l'utilisateur sauvegardé dans le navigateur
const savedUser = localStorage.getItem('user');

// 2. Définir l'état initial de l'authentification
const initialState = {
    user: savedUser ? JSON.parse(savedUser) : null,
    token: localStorage.getItem('token') || null
};

// 3. Créer le slice d'authentification
const authSlice = createSlice({
    name: 'auth',
    initialState,

    reducers: {

        // Connexion réussie
        loginSuccess: (state, action) => {

            // Récupérer les données envoyées par dispatch
            const { user, token } = action.payload;

            // Mettre à jour l'état Redux
            state.user = user;
            state.token = token;

            // Sauvegarder la session dans le navigateur
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('token', token);
        },

        // Déconnexion
        logout: (state) => {

            // Réinitialiser l'état Redux
            state.user = null;
            state.token = null;

            // Supprimer la session sauvegardée
            localStorage.removeItem('user');
            localStorage.removeItem('token');
        }
    }
});

// 4. Exporter les actions
export const { loginSuccess, logout } = authSlice.actions;

// 5. Exporter le reducer pour le store
export default authSlice.reducer;