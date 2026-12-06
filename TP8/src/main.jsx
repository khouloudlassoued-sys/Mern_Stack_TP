import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// TP8 : importer Provider pour connecter Redux à React
import { Provider } from 'react-redux';

// TP8 : importer notre store Redux
import { store } from './redux/store';

import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>

        {/* TP8 : rendre le store accessible à toute l'application */}
        <Provider store={store}>

            {/* Gestion de la navigation entre les pages */}
            <BrowserRouter>
                <App />
            </BrowserRouter> 

        </Provider>

    </React.StrictMode>
);