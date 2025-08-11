# Manuel de synthèse - API Bibliothèque (FR)

Objectif:
Fournir un résumé clair du projet pour la révision et la soutenance.

1) Architecture & fichiers clés
- app.js : point d'entrée, configuration des middlewares (helmet, cors, rate-limit), routes.
- config/db.js : connexion à MongoDB.
- models/ : définitions Mongoose (Utilisateur, Livre).
- controllers/ : logique métier (auth, livres).
- routes/ : endpoints publics et protégés.
- middleware/ : auth (JWT), upload (Multer), valider (Joi).
- validators/ : règles Joi pour les données entrantes.
- public/uploads : images uploadées.
- README_FR.md : guide d'installation rapide.

2) Flux principal (ex: création d'un livre)
Client -> Authorization: Bearer <token> -> app.js -> authMiddleware (vérifie token) -> multer (upload image) -> valider (Joi) -> controleur.creerLivre -> MongoDB

3) Sécurité & bonnes pratiques
- JWT pour authentification sans état.
- Bcrypt pour hasher les mots de passe.
- Helmet + rate-limit pour renforcer la sécurité.
- Ne pas stocker les secrets dans le repo (utiliser .env).
- Pour production: stocker images sur S3/Cloudinary, activer HTTPS, config CORS stricte.

4) Commandes utiles
- Installer: npm install
- Lancer en dev: npm run dev
- Lancer en prod: npm start

5) Points pour l'oral
- Expliquer le rôle de chaque middleware.
- Montrer le flow d'authentification (inscription -> login -> token).
- Parler des améliorations possibles (tests, docker, CI/CD).
