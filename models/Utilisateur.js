// Modèle Utilisateur (collection 'utilisateurs')
// const mongoose = require('mongoose');

// const utilisateurSchema = new mongoose.Schema({
//   email: { type: String, required: true, unique: true, lowercase: true, trim: true },
//   motDePasse: { type: String, required: true }, // hashé
//   nom: { type: String, trim: true }
// }, { timestamps: true });

// module.exports = mongoose.model('Utilisateur', utilisateurSchema);


const mongoose=require("mongoose")
const utilisateur=new utilisateurSchema({
  nom:{type:String,required:true},
  motDepass:{type:String,require:true},
  email:{type:String,require:true,unique:true}
},{timestamps:true})
module.exports=mongoose.model("utilisateur",utilisateurSchema)