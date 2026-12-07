import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';


import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {

    // États locaux du formulaire
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Envoyer des actions vers Redux
    const dispatch = useDispatch();

    // Naviguer entre les pages
    const navigate = useNavigate();

    // Fonction exécutée lors de la soumission
    const handleSubmit = async (e) => {

        // Empêcher le rechargement de la page
        e.preventDefault();

        // Réinitialiser le message d'erreur
        setError('');

        try {

            // Envoyer les identifiants au backend TP4
            const res = await api.post('/users/login', {
                email,
                password
            });

            // Séparer le token des informations utilisateur
            const { token, ...user } = res.data;

            // Enregistrer la session dans Redux
            dispatch(loginSuccess({ user, token }));

            // Rediriger vers la liste des articles
            navigate('/articles');

        } catch (err) {

            // Afficher le message d'erreur du backend
            setError(
                err.response?.data?.message
                || 'Erreur de connexion'
            );
        }
    };

    return (
        <div>
            <h2>Connexion</h2>

            {/* Afficher une erreur si elle existe */}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Mot de passe</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">
                    Se connecter
                </button>

            </form>

            <p>
            Pas encore de compte ? <Link to="/register">S'inscrire</Link>
            </p>
        </div>
    );
}