# API Bibliothèque - Version complète (FR)

Description:
API REST pour gérer des livres avec image, pagination, tri et authentification.

Installation rapide:
1. Copier `.env.example` en `.env` et remplir `MONGO_URI` et `JWT_SECRET`.
2. npm install
3. npm run dev

Endpoints principaux:
- POST /api/auth/inscription
- POST /api/auth/connexion
- POST /api/livres (auth, multipart, field 'image')
- GET /api/livres?page=1&limit=10&sort=createdAt:desc&q=mot
- GET /api/livres/:id
- PUT /api/livres/:id
- DELETE /api/livres/:id
