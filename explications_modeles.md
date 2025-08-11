# Explications détaillées des modèles (FR)

## Modèle Utilisateur (models/Utilisateur.js)
- email (String, required, unique): identifiant principal de l'utilisateur.
- motDePasse (String, required): stocke le hash bcrypt du mot de passe.
- nom (String, optional): nom affiché.
- timestamps: createdAt et updatedAt ajoutés automatiquement.

Utilisation:
- Lors de l'inscription, hasher le mot de passe (bcrypt) puis sauver le document.
- Lors de la connexion, comparer le motDePasse envoyé avec bcrypt.compare.

## Modèle Livre (models/Livre.js)
- titre (String, required): titre du livre.
- auteur (String, required): nom de l'auteur.
- resume (String, required): résumé ou description courte.
- urlImage (String, optional): chemin relatif vers l'image stockée dans /uploads.
- creePar (ObjectId, ref Utilisateur): référence vers le créateur du livre (permets vérifier propriétaires).
- timestamps: createdAt (date d'ajout) et updatedAt (date de modification).

Utilisation:
- Lors de la création, si req.file existe, stocker `/uploads/<filename>` dans urlImage.
- Lors de la modification/suppression, vérifier que req.utilisateur._id === livre.creePar pour autoriser l'action.

## Indexation & requêtes recommandées
- Pour recherche par titre/auteur: utiliser des index textuels si grand volume.
- Pour pagination: utiliser .skip().limit() comme implémenté ou un système basé sur curseur pour grandes collections.
