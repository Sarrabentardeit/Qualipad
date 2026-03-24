# ALEXANPAD - Frontend

Application React.js frontend pour ALEXANPAD - L'ASSISTANT QUALITE

## Technologies utilisées

- **React.js** 18.3.1
- **Vite** 7.2.4
- **React Router DOM** 7.11.0
- **Tailwind CSS** 3.4.13

## Installation

```bash
npm install
```

## Développement

Pour lancer le serveur de développement :

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## Build

Pour créer une version de production :

```bash
npm run build
```

## Prévisualisation

Pour prévisualiser la version de production :

```bash
npm run preview
```

## Structure du projet

```
frontend/
├── public/          # Fichiers statiques
├── src/
│   ├── components/  # Composants réutilisables
│   ├── layouts/     # Layouts de pages
│   ├── pages/       # Pages de l'application
│   ├── utils/       # Utilitaires
│   ├── App.jsx      # Composant principal
│   ├── main.jsx     # Point d'entrée
│   └── index.css    # Styles globaux
├── index.html       # Fichier HTML principal
├── vite.config.js   # Configuration Vite
├── tailwind.config.js  # Configuration Tailwind CSS
└── postcss.config.js   # Configuration PostCSS
```

## Pages disponibles

- `/login` - Page de connexion
- `/dashboard` - Tableau de bord
- `/gestion-parc` - Gestion du parc d'équipements
- `/utilisateurs` - Gestion des utilisateurs
- `/utilisateurs/ajouter` - Ajouter un utilisateur
- `/etablissements` - Gestion des établissements
- `/anomalies` - Gestion des anomalies (Archives, Statistiques, Paramètres)
- `/anomalies/ajouter` - Ajouter une anomalie


