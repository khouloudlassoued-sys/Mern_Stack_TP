import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {

    // Récupérer l'utilisateur connecté depuis Redux
    const user = useSelector((state) => state.auth.user);

    // Si aucun utilisateur n'est connecté
    if (!user) {

        // Rediriger vers la page de connexion
        return <Navigate to="/login" replace />;
    }

    // Sinon, afficher le composant protégé
    return children;
}