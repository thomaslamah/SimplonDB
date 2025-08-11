// Modèle Livre (collection 'livres')
// const mongoose = require('mongoose');

// const livreSchema = new mongoose.Schema({
//   titre: { type: String, required: true, trim: true },
//   auteur: { type: String, required: true, trim: true },
//   resume: { type: String, required: true },
//   urlImage: { type: String }, // chemin relatif vers /uploads/...
//   creePar: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' }
// }, { timestamps: true });

// module.exports = mongoose.model('Livre', livreSchema);





const { required } = require("joi")
const mongoose=require("mongoose")
const livreSchema= new mongoose.Schema({
  auteur:{type:String,required:true,trim:true},
  titre:{type:String,required:true,trim:true},
  resume:{type:String,required:true},
  imaga:{type:String}
},{timestamps:true})

module.exports=mongoose.model("livre",livreSchema)