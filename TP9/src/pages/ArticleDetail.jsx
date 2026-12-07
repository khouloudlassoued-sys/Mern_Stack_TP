import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');

  // États pour le résumé IA
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreurAI, setErreurAI] = useState('');

  // Récupérer un article
  useEffect(() => {
    setLoading(true);
    setSynthese(null);
    setErreurAI('');

    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        setArticle(null);
      } finally {
        setLoading(false);
      }
    }

    fetchOne();
  }, [id]);

  // Supprimer un article
  const handleDelete = async () => {
    if (!window.confirm('Supprimer définitivement cet article ?')) return;

    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');

    } catch (err) {
      setErreur(
        err.response?.data?.message ||
        'Suppression impossible : serveur injoignable.'
      );
    }
  };

  // Résumer un article avec l'IA
  const handleResumer = async () => {
    setLoadingAI(true);
    setErreurAI('');
    setSynthese(null);

    try {
      const response = await api.post('/ai/summarize', {
        titre: article.title,
        contenu: article.content
      });

      setSynthese(response.data);

    } catch (err) {
      setErreurAI(
        err.response?.data?.message ||
        'Erreur lors du résumé IA.'
      );
    } finally {
      setLoadingAI(false);
    }
  };

  if (loading) return <p>Chargement...</p>;

  if (!article) {
    return (
      <div style={{
        background: '#fef2f2',
        padding: '20px',
        borderRadius: '8px',
        color: '#b91c1c'
      }}>
        <h3>Article #{id} introuvable.</h3>

        <Link
          to="/articles"
          style={{
            color: '#2563eb',
            display: 'inline-block',
            marginTop: '10px'
          }}
        >
          &larr; Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <article style={{
      background: 'white',
      padding: '28px',
      borderRadius: '12px',
      border: '1px solid #e2e8f0'
    }}>

      {/* Titre de l'article */}
      <h1 style={{
        fontSize: '1.8rem',
        margin: '12px 0 8px'
      }}>
        {article.title}
      </h1>

      {/* Auteur */}
      <p style={{
        color: '#64748b',
        marginBottom: '20px'
      }}>
        Par <strong>{article.author?.name || 'Inconnu'}</strong>
        {' '}&bull; ID #{article._id}
      </p>

      {/* Contenu de l'article */}
      <p style={{
        lineHeight: 1.7,
        color: '#1e293b',
        whiteSpace: 'pre-wrap'
      }}>
        {article.content}
      </p>

      {/* Bouton de résumé IA */}
      <button
        type="button"
        onClick={handleResumer}
        disabled={loadingAI}
        style={{
          background: '#7c3aed',
          color: 'white',
          padding: '10px 16px',
          border: 'none',
          borderRadius: '6px',
          fontWeight: 'bold',
          marginTop: '20px',
          cursor: loadingAI ? 'not-allowed' : 'pointer',
          opacity: loadingAI ? 0.6 : 1
        }}
      >
        {loadingAI
          ? 'Analyse en cours...'
          : '✨ Résumer avec l’IA'}
      </button>

      {/* Erreur IA */}
      {erreurAI && (
        <p style={{
          background: '#fef2f2',
          color: '#b91c1c',
          padding: '10px',
          borderRadius: '6px',
          marginTop: '16px'
        }}>
          {erreurAI}
        </p>
      )}

      {/* Résumé intelligent */}
      {synthese && (
        <div style={{
          background: '#f5f3ff',
          border: '1px solid #ddd6fe',
          borderRadius: '8px',
          padding: '18px',
          marginTop: '20px'
        }}>

          <h3 style={{
            color: '#7c3aed',
            marginBottom: '12px'
          }}>
            ✨ Résumé intelligent
          </h3>

          <p style={{
            color: '#64748b',
            marginBottom: '12px'
          }}>
            Temps de lecture : {synthese.tempsLecture} min
          </p>

          <ul style={{
            paddingLeft: '20px',
            lineHeight: 1.8
          }}>
            {synthese.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>

        </div>
      )}

      {/* Erreur de suppression */}
      {erreur && (
        <p style={{
          background: '#fef2f2',
          color: '#b91c1c',
          padding: '10px',
          borderRadius: '6px',
          marginTop: '16px'
        }}>
          {erreur}
        </p>
      )}

      {/* Navigation et suppression */}
      <div style={{
        marginTop: '24px',
        paddingTop: '14px',
        borderTop: '1px solid #e2e8f0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>

        <Link
          to="/articles"
          style={{
            color: '#2563eb',
            fontWeight: '600',
            textDecoration: 'none'
          }}
        >
          &larr; Retour à la liste
        </Link>

        <button
          onClick={handleDelete}
          style={{
            color: '#b91c1c',
            border: '1px solid #b91c1c',
            background: 'white',
            borderRadius: '6px',
            padding: '8px 14px',
            cursor: 'pointer'
          }}
        >
          Supprimer
        </button>

      </div>
    </article>
  );
}