// Contrôleur auth: inscription et connexion
const Utilisateur = require('../models/Utilisateur');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.inscription = async (req, res) => {
  const { email, motDePasse, nom } = req.body;
  try {
    let user = await Utilisateur.findOne({ email });
    if (user) return res.status(400).json({ message: 'Email déjà utilisé' });

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(motDePasse, salt);

    user = new Utilisateur({ email, motDePasse: hash, nom });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.TOKEN_EXPIRES_IN });
    return res.status(201).json({ token, utilisateur: { id: user._id, email: user.email, nom: user.nom } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur lors de l\'inscription' });
  }
};

exports.connexion = async (req, res) => {
  const { email, motDePasse } = req.body;
  try {
    const user = await Utilisateur.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Identifiants invalides' });

    const isMatch = await bcrypt.compare(motDePasse, user.motDePasse);
    if (!isMatch) return res.status(400).json({ message: 'Identifiants invalides' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.TOKEN_EXPIRES_IN });
    return res.json({ token, utilisateur: { id: user._id, email: user.email, nom: user.nom } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur lors de la connexion' });
  }
};
