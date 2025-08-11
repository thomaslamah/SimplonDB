// Middleware JWT: vérifie le token et attache l'utilisateur à req.utilisateur
const jwt = require('jsonwebtoken');
const Utilisateur = require('../models/Utilisateur');

module.exports = async (req, res, next) => {
  const authHeader = req.header('Authorization');
  if (!authHeader) return res.status(401).json({ message: 'Jeton manquant' });

  const token = authHeader.replace('Bearer ', '');
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const utilisateur = await Utilisateur.findById(payload.id).select('-motDePasse');
    if (!utilisateur) return res.status(401).json({ message: 'Utilisateur introuvable' });
    req.utilisateur = utilisateur;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Jeton invalide' });
  }
};
