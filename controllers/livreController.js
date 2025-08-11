// Contrôleur livres: CRUD
const Livre = require('../models/Livre');

exports.creerLivre = async (req, res) => {
  try {
    const { titre, auteur, resume } = req.body;
    const urlImage = req.file ? `/uploads/${req.file.filename}` : undefined;
    const livre = new Livre({ titre, auteur, resume, urlImage  });
    await livre.save();
    return res.status(201).json(livre);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur création livre' });
  }
};

exports.listerLivres = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;
    let sort = {};
    if (req.query.sort) {
      const [champ, ordre] = req.query.sort.split(':');
      sort[champ] = ordre === 'desc' ? -1 : 1;
    } else sort = { createdAt: -1 };

    const filtre = req.query.q ? { $or: [
      { titre: new RegExp(req.query.q, 'i') },
      { auteur: new RegExp(req.query.q, 'i') }
    ] } : {};

    const [total, livres] = await Promise.all([
      Livre.countDocuments(filtre),
      Livre.find(filtre).sort(sort).skip(skip).limit(limit).lean()
    ]);

    return res.json({ total, page, pages: Math.ceil(total/limit), limit, data: livres });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur récupération livres' });
  }
};

exports.getLivreParId = async (req, res) => {
  try {
    const livre = await Livre.findById(req.params.id).populate('creePar', 'email nom');
    if (!livre) return res.status(404).json({ message: 'Livre introuvable' });
    return res.json(livre);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.modifierLivre = async (req, res) => {
  try {
    const livre = await Livre.findById(req.params.id);
    if (!livre) return res.status(404).json({ message: 'Livre introuvable' });

    const { titre, auteur, resume } = req.body;
    livre.titre = titre;
    livre.auteur = auteur;
    livre.resume = resume;
    if (req.file) livre.urlImage = `/uploads/${req.file.filename}`;
    await livre.save();
    return res.json(livre);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur mise à jour' });
  }
};

exports.supprimerLivre = async (req, res) => {
  try {
    const livre = await Livre.findById(req.params.id);
    if (!livre) return res.status(404).json({ message: 'Livre introuvable' });
   
    await livre.remove();
    return res.json({ message: 'Livre supprimé' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur suppression' });
  }
};
