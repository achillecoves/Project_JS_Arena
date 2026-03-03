# ⚔️ JS Arena

Un jeu de combat multijoueur en temps réel développé en **JavaScript Vanilla**, structuré en **MVC**, avec un backend **Python** servant d'API REST et un système de stats complet.

---

## 📋 Présentation

**JS Arena** est un jeu d'arène multijoueur jouable dans le navigateur. Les joueurs se connectent via un portail, choisissent leur pseudo et leur skin, puis s'affrontent dans une arène rendue sur **Canvas HTML5**. Un dashboard séparé permet de consulter les statistiques de chaque joueur en temps réel.

---

## ✨ Fonctionnalités

- 🧑‍💻 **Portail de connexion** : pseudo, lien backend et sélection de skin avant d'entrer en jeu
- 🎨 **29 skins jouables** : sprites pixel art sélectionnables dans une grille animée
- 🎮 **Arène de jeu** : rendu Canvas 800×600 avec HUD latéral
- 📊 **Dashboard de stats** : consultation des stats de tous les joueurs en temps réel (auto-refresh toutes les 5 secondes)
- 🏆 **Classements** : KDA, parties jouées, classement global, rang de la dernière partie
- 🔌 **Backend configurable** : l'IP et le port du serveur sont saisis directement dans l'interface
- 🏗️ **Architecture MVC** : code organisé en Model / View / Controller

---

## 🗂️ Structure du projet

```
Project_JS_Arena/
│
├── portail.html        # Page de connexion et choix du skin
├── portail.css
├── portail.js          # Sélection du sprite, stockage localStorage, redirection
│
├── game.html           # Arène de jeu (Canvas principal + HUD)
├── game.css
├── main.js             # Point d'entrée — instancie Game, GameView, GameController
│
├── dashboard.html      # Page de stats joueurs
├── dashboard.css
├── dashboard.js        # Fetch API REST, rendu des classements, auto-refresh
│
├── model/
│   └── Game.js         # Logique du jeu (état, entités, règles)
│
├── view/
│   └── GameViews.js    # Rendu Canvas (arène, HUD, animations)
│
├── controller/
│   └── GameController.js  # Entrées joueur, boucle de jeu, événements
│
├── backend/            # Serveur Python (API REST)
│
├── assets/             # Sprites des personnages (1.png → 29.png)
└── background/         # Assets de fond de l'arène
```

---

## 🏗️ Architecture MVC

```
main.js
  ├── new Game()              → Model  : état du jeu, entités, logique
  ├── new GameView(game)      → View   : rendu Canvas, HUD
  └── new GameController(...) → Controller : boucle de jeu, inputs
```

---

## 🌐 Pages

### Portail (`portail.html`)

Page d'entrée du jeu. Le joueur renseigne son pseudo, l'adresse du backend et choisit son skin parmi 29 sprites pixel art. Les données sont stockées en `localStorage` avant la redirection vers `game.html`.

### Arène (`game.html`)

Page principale du jeu. Trois canvas sont utilisés :

| Canvas          | Taille     | Rôle                  |
|-----------------|------------|-----------------------|
| `monCanvas`     | 800 × 600  | Arène principale      |
| `monCanvasDeux` | 200 × 100  | HUD joueur 1          |
| `monCanvasTrois`| 200 × 100  | HUD joueur 2          |

### Dashboard (`dashboard.html`)

Interface de statistiques. L'utilisateur saisit l'IP:PORT du backend, puis les classements se mettent à jour automatiquement toutes les **5 secondes**.

| Panneau            | Contenu                              |
|--------------------|--------------------------------------|
| KDA                | Ratio kills/deaths trié              |
| Last Game Rank     | Classement de la dernière partie     |
| Overall Ranking    | Classement global de tous les joueurs|
| Games Played       | Nombre de parties jouées             |

---

## 🔌 API Backend

Le backend Python expose une API REST. L'adresse est configurable depuis l'interface.

| Endpoint                  | Description                         |
|---------------------------|-------------------------------------|
| `GET /api/listPlayers`    | Retourne la liste de tous les joueurs |
| `GET /api/stats?name=...` | Retourne les stats d'un joueur      |

### Exemple de réponse `/api/stats`

```json
{
  "kdRatio": 2.4,
  "gamesPlayed": 17,
  "lastGameRank": 2,
  "overallRanking": 5
}
```

---

## ⚙️ Installation

### Prérequis

- Navigateur moderne (Chrome, Firefox, Edge)
- Python 3.x (pour le backend)

### Lancer le backend

```bash
cd backend
python server.py
```

> Par défaut sur `http://127.0.0.1:8000`

### Lancer le frontend

Servez les fichiers depuis un serveur HTTP local (obligatoire pour les modules ES6) :

```bash
# Avec Python
python -m http.server 5500

# Ou avec Node.js (npx)
npx serve .
```

Puis ouvrir dans le navigateur :

```
http://localhost:5500/portail.html
```

---

## 🛠️ Technologies utilisées

| Côté        | Stack                                     |
|-------------|-------------------------------------------|
| Front-end   | JavaScript Vanilla (ES6 modules)          |
| Rendu       | Canvas HTML5                              |
| Style       | CSS3 + Bootstrap 5.3                      |
| Architecture| MVC (Model / View / Controller)           |
| Back-end    | Python (API REST)                         |
| Persistance | localStorage (session côté client)        |

---

## 👨‍💻 Auteurs

Projet réalisé dans le cadre d'un cours de développement web — frontend par **achillecoves**.
