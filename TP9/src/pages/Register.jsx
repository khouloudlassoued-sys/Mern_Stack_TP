import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';

import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Register() {

    // États locaux du formulaire
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [age, setAge] = useState('');
    const [error, setError] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Soumission du formulaire
    const handleSubmit = async (e) => {

        e.preventDefault();
        setError('');

        try {

            // Préparer les données du nouvel utilisateur
            const data = { name, email, password };

            // Ajouter l'âge uniquement s'il est renseigné
            if (age !== '') {
                data.age = Number(age);
            }

            // Envoyer les données au backend TP4
            const res = await api.post('/users/register', data);

            // Séparer le token des informations utilisateur
            const { token, ...user } = res.data;

            // Connecter automatiquement l'utilisateur
            dispatch(loginSuccess({ user, token }));

            // Rediriger vers les articles
            navigate('/articles');

        } catch (err) {

            // Afficher le message d'erreur
            setError(
                err.response?.data?.message
                || "Erreur lors de l'inscription"
            );
        }
    };

    return (
        <div>
            <h2>Inscription</h2>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Nom</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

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
                        minLength={6}
                        required
                    />

                    {/* Afficher un message si le mot de passe est trop court */}
                    {password.length > 0 && password.length < 6 && (
                        <p style={{ color: 'red' }}>
                            Le mot de passe doit contenir au moins 6 caractères.
                        </p>
                    )}
                </div>

                <div>
                    <label>Âge (facultatif)</label>
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        min={4}
                    />
                </div>

                <button type="submit">
                    S'inscrire
                </button>

            </form>

            <p>
                Déjà inscrit ? <Link to="/login">Se connecter</Link>
            </p>
        </div>
    );
}