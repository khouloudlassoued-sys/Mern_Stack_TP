const express = require('express');
const { rateLimit } = require('express-rate-limit');

const {
    genererBrouillon,
    resumerArticle
} = require('../services/groqService');

const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// Limiter les appels IA à 10 requêtes par minute et par IP
const aiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 10,
    message: {
        message: 'Trop de requêtes IA. Réessayez dans une minute.'
    }
});

// Générer un brouillon (route protégée)
router.post('/draft', protect, aiLimiter, async (req, res) => {
    try {
        const { titre } = req.body;

        if (typeof titre !== 'string' || titre.trim().length < 3) {
            return res.status(400).json({
                message: 'Titre invalide'
            });
        }

        const brouillon = await genererBrouillon(titre);

        res.status(200).json({ brouillon });

    } catch (error) {
        console.error(error.message);

        res.status(502).json({
            message: 'Erreur de génération IA'
        });
    }
});

// Résumer un article
router.post('/summarize', aiLimiter, async (req, res) => {
    try {
        const { titre, contenu } = req.body;

        if (
            typeof contenu !== 'string' ||
            contenu.trim().length < 30
        ) {
            return res.status(400).json({
                message: 'Contenu insuffisant'
            });
        }

        const synthese = await resumerArticle(
            titre || 'Article MERN',
            contenu
        );

        res.status(200).json(synthese);

    } catch (error) {
        console.error(error.message);

        res.status(502).json({
            message: 'Erreur de résumé IA'
        });
    }
});

module.exports = router;