// const mongoose = require('mongoose');

const mongoose=require("mongoose")
const connexionDB=async(uri)=>{
  try {
    await mongoose.connect(uri);
    console.log("Connexion reussie avec sucèss")
  } catch (error) {
    console.error("Erreur de connexion à MongoDBB")
    process.exit(1)
  }
}
module.exports=connexionDB;