// Importer la fonction permettant de créer le store Redux
import { configureStore } from '@reduxjs/toolkit';

// Importer le reducer du slice d'authentification
import authReducer from './authSlice';

// Créer le store global de l'application
export const store = configureStore({
    reducer: {

        // Enregistrer le reducer d'authentification
        auth: authReducer

    }
});