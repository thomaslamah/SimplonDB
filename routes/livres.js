// Routes livres
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');
const valider = require('../middleware/valider');
const { schemaLivre } = require('../validators/livreValidator');
const controleur = require('../controllers/livreController');

router.post('/', /*auth,*/ upload.single('image'), controleur.creerLivre);
router.get('/', controleur.listerLivres);
router.get('/:id', controleur.getLivreParId);
router.put('/:id', auth, upload.single('image'), valider(schemaLivre), controleur.modifierLivre);
router.delete('/:id', auth, controleur.supprimerLivre);

module.exports = router;
