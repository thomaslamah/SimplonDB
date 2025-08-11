// // Point d'entrée de l'application


// const express = require('express');
// const cors = require('cors');
// const helmet = require('helmet');
// const rateLimit = require('express-rate-limit');
// const path = require('path');

// const connexionDB = require('./config/db');
// const routesAuth = require('./routes/auth');
// const routesLivres = require('./routes/livres');
// require('dotenv').config()


// const app = express();

// // Connexion à la base
// connexionDB(process.env.MONGO_URI)
// // Middlewares globaux
// app.use(helmet()); // sécurité des headers
// app.use(cors());
// app.use(express.json());

// // limiter le nombre de requêtes pour éviter les abus
// const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
// app.use(limiter);

// // Servir les images
// app.use('/uploads', express.static(path.join(__dirname, process.env.UPLOAD_DIR || 'public/uploads')));

// // Routes
// app.use('/api/auth', routesAuth);
// app.use('/api', routesLivres);

// // 404
// app.use((req, res) => res.status(404).json({ message: 'Route introuvable' }));

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));




















const express=require("express")
const connexionDB=require("./config/db")
require("dotenv").config()
const app=express()
connexionDB(process.env.MONGO_URI)