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


const livre=require("./models/Livre")
exports.creerLivre=async(req,res)=>{
    try {
        const {titre,auteur,resume}=req.body
        const urlImage=req.file?`upload/${req.file.filename}`:undefined;
        const livre =new livre({titre,auteur,urlImage})
        await livre.save()
        return res.status(201).json(livre)
    } catch (error) {
        console.error(err)
        return res.status(500).json({message:"Erreur de creation"})        
    }
}