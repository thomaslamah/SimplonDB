// Routes d'authentification
const express = require('express');
const router = express.Router();
const { inscription, connexion } = require('../controllers/authController');
const valider = require('../middleware/valider');
const { schemaInscription, schemaConnexion } = require('../validators/authValidator');

router.post('/inscription', valider(schemaInscription), inscription);
router.post('/connexion', valider(schemaConnexion), connexion);

module.exports = router;
