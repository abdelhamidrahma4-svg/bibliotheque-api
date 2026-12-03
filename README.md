# Bibliothèque API

API REST de gestion de bibliothèque (thème : **Bibliothèque**, objet principal : **Book**), développée avec Node.js, Express et MongoDB. L'authentification est gérée par JWT.

**Auteur :** [rahma]

## Technologies

- Node.js, Express
- MongoDB Atlas, Mongoose
- bcrypt (hash des mots de passe)
- jsonwebtoken (authentification JWT)
- dotenv (variables d'environnement)
- nodemon (développement)

## Architecture (MVC)

```
bibliotheque-api/
├── Models/          # Schémas Mongoose (user.js, book.js)
├── Controllers/     # Logique métier (userController.js, bookController.js)
├── Routes/          # Définition des routes (userRouter.js, bookRouter.js)
├── Middleware/      # Middleware JWT (auth.js)
├── app.js           # Point d'entrée
├── .env.example     # Modèle des variables d'environnement
└── README.md
```

## Installation

```bash
git clone <url-du-depot>
cd bibliotheque-api
npm install
```

## Configuration

Crée un fichier `.env` à la racine, en suivant `.env.example` :

```
PORT=3000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/bibliotheque
JWT_SECRET=une_cle_secrete_longue_et_compliquee
JWT_EXPIRES_IN=1h
```

| Variable | Description |
|---|---|
| `PORT` | Port du serveur |
| `MONGODB_URI` | Lien de connexion MongoDB Atlas |
| `JWT_SECRET` | Clé secrète pour signer les tokens |
| `JWT_EXPIRES_IN` | Durée de validité du token (ex. `1h`) |

## Lancement

```bash
npm run dev     # développement (nodemon)
npm start       # production
```

Le serveur démarre sur `http://localhost:3000`.

## Modèles

### User

| Champ | Type | Contraintes |
|---|---|---|
| name | String | requis |
| email | String | requis, unique, minuscule |
| password | String | requis, min 6 caractères (hashé) |
| createdAt / updatedAt | Date | automatiques |

### Book

| Champ | Type | Contraintes |
|---|---|---|
| title | String | requis |
| author | String | requis |
| isbn | String | unique (optionnel) |
| category | String | optionnel |
| publishedYear | Number | optionnel |
| quantity | Number | défaut 1, min 0 |
| available | Boolean | défaut true |
| createdAt / updatedAt | Date | automatiques |

## Documentation des API

Les routes protégées nécessitent l'en-tête : `Authorization: Bearer <token>`

| Route | Méthode | Body | Réponse | Protégée |
|---|---|---|---|---|
| `/users/register` | POST | `{ name, email, password }` | 201 `{ message, user }` ; 400 champs manquants ; 409 email déjà utilisé | Non |
| `/users/login` | POST | `{ email, password }` | 200 `{ message, token }` ; 401 identifiants incorrects | Non |
| `/books` | GET | — | 200 liste des livres | Non |
| `/books/:id` | GET | — | 200 livre ; 404 introuvable ; 400 ID invalide | Non |
| `/books` | POST | `{ title, author, ... }` | 201 livre créé ; 400 erreur de validation ; 401 token manquant | Oui |
| `/books/:id` | PUT | champs à modifier | 200 livre modifié ; 404 introuvable ; 401 | Oui |
| `/books/:id` | DELETE | — | 200 `{ message: "Livre supprimé" }` ; 404 ; 401 | Oui |

## Exemples de requêtes

**Inscription**

```json
POST /users/register
{ "name": "Ali", "email": "ali@test.com", "password": "123456" }
```

**Connexion**

```json
POST /users/login
{ "email": "ali@test.com", "password": "123456" }
```

Réponse :

```json
{ "message": "Connexion réussie", "token": "eyJhbGciOi..." }
```

**Ajout d'un livre** (avec `Authorization: Bearer <token>`)

```json
POST /books
{ "title": "Les Misérables", "author": "Victor Hugo", "category": "Roman", "publishedYear": 1862 }
```

## Tests

Une collection Postman est fournie dans le dépôt (`Bibliotheque API.postman_collection.json`). Les tests couvrent : inscription, connexion, CRUD des livres, et l'accès refusé (401) sans token.

## Sécurité

- Mots de passe hashés avec bcrypt
- Routes d'écriture protégées par JWT
- Secrets stockés dans `.env` (non versionné)