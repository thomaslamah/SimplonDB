const Joi = require('joi');

exports.schemaInscription = Joi.object({
  email: Joi.string().email().required(),
  motDePasse: Joi.string().min(6).required(),
  nom: Joi.string().min(2).optional()
});

exports.schemaConnexion = Joi.object({
  email: Joi.string().email().required(),
  motDePasse: Joi.string().required()
});

