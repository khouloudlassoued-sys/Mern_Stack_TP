import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
  const [categorie, setCategorie] = useState('Architecture');
  const [titre, setTitre] = useState('');
  const [contenu, setContenu] = useState('');
  const [erreur, setErreur] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  const navigate = useNavigate();

  // Publier un article
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!titre.trim() || !contenu.trim()) {
      setErreur('Veuillez remplir le titre et le contenu.');
      return;
    }

    try {
      await api.post('/articles', {
        title: titre,
        content: contenu,
        category: categorie
      });

      navigate('/articles');

    } catch (err) {
      setErreur(
        err.response?.data?.message ||
        'Impossible de publier : serveur injoignable.'
      );
    }
  };

  // Générer un brouillon avec l'IA
  const handleGenererIA = async () => {
    if (titre.trim().length < 3) {
      setErreur('Veuillez saisir un titre valide.');
      return;
    }

    setErreur('');
    setLoadingAI(true);

    try {
      const response = await api.post('/ai/draft', {
        titre: titre
      });

      setContenu(response.data.brouillon);

    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        'Erreur lors de la génération IA.'
      );
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div style={{
      maxWidth: '580px',
      margin: '0 auto',
      background: 'white',
      padding: '26px',
      borderRadius: '12px',
      border: '1px solid #e2e8f0'
    }}>

      <h2 style={{
        fontSize: '1.5rem',
        fontWeight: 'bold',
        marginBottom: '16px'
      }}>
        Publier un Nouvel Article
      </h2>

      {erreur && (
        <p style={{
          background: '#fef2f2',
          color: '#b91c1c',
          padding: '10px',
          borderRadius: '6px',
          marginBottom: '12px'
        }}>
          {erreur}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}
      >

        {/* Titre */}
        <div>
          <label style={{
            display: 'block',
            fontWeight: 'bold',
            fontSize: '0.85rem',
            marginBottom: '4px'
          }}>
            Titre
          </label>

          <input
            type="text"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1'
            }}
          />
        </div>

        {/* Catégorie */}
        <div>
          <label style={{
            display: 'block',
            fontWeight: 'bold',
            fontSize: '0.85rem',
            marginBottom: '4px'
          }}>
            Catégorie
          </label>

          <select
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1'
            }}
          >
            <option value="Architecture">Architecture</option>
            <option value="Front-End">Front-End</option>
            <option value="Back-End">Back-End</option>
            <option value="Cybersecurite">Cybersecurite</option>
          </select>
        </div>

        {/* Bouton de génération IA */}
        <button
          type="button"
          onClick={handleGenererIA}
          disabled={loadingAI}
          style={{
            background: '#7c3aed',
            color: 'white',
            padding: '10px',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: loadingAI ? 'not-allowed' : 'pointer',
            opacity: loadingAI ? 0.6 : 1
          }}
        >
          {loadingAI
            ? 'Génération en cours...'
            : '✨ Générer avec l’IA'}
        </button>

        {/* Contenu */}
        <div>
          <label style={{
            display: 'block',
            fontWeight: 'bold',
            fontSize: '0.85rem',
            marginBottom: '4px'
          }}>
            Contenu
          </label>

          <textarea
            rows="8"
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1'
            }}
          />
        </div>

        {/* Publication */}
        <button
          type="submit"
          className="btn-primary"
          disabled={loadingAI}
        >
          Enregistrer sur Express
        </button>

      </form>
    </div>
  );
}