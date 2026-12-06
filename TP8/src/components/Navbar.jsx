import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

// TP8 : hooks Redux
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {

  // Récupérer l'utilisateur connecté depuis Redux
  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Gérer la déconnexion
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header style={{
      backgroundColor: '#1e3a8a',
      color: 'white',
      padding: '14px 20px'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>

        <h1 style={{ fontSize: '1.2rem' }}>
          Polytech Portal -- MERN S8
        </h1>

        <nav style={{ display: 'flex', gap: '8px' }}>

          {/* Liens accessibles à tous */}
          <NavLink to="/" end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }>
            Accueil
          </NavLink>

          <NavLink to="/articles"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }>
            Articles (API)
          </NavLink>

          {/* Vérifier si l'utilisateur est connecté */}
          {user ? (
            <>
              <NavLink to="/nouveau"
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }>
                + Publier
              </NavLink>

              <span>Bonjour, {user.name}</span>

              <button onClick={handleLogout}>
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login"
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }>
                Connexion
              </NavLink>

              <NavLink to="/register"
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }>
                Inscription
              </NavLink>
            </>
          )}

        </nav>
      </div>
    </header>
  );
}