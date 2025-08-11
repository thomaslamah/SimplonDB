const Joi = require('joi');

exports.schemaLivre = Joi.object({
  titre: Joi.string().min(1).max(255).required(),
  auteur: Joi.string().min(1).max(255).required(),
  resume: Joi.string().min(10).required()
});
