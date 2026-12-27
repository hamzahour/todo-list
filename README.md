# Gestionnaire de Tâches — Todo List (React)

[![Déployé sur Vercel](https://img.shields.io/badge/Vercel-En%20Ligne-000000?style=for-the-badge&logo=vercel)](https://todo-list-ecru-one-sqkif20lez.vercel.app/#/todos)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-HashRouter-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Lingui i18n](https://img.shields.io/badge/i18n-Lingui_FR%2FEN-10B981?style=for-the-badge)](https://lingui.dev/)

Application web de gestion de tâches réalisée avec **React** et **Vite** dans le cadre du TP fil rouge Web Frontend (ENSICAEN).

---

## Démo en ligne

🔗 **Application déployée sur Vercel :** [https://todo-list-ecru-one-sqkif20lez.vercel.app/#/todos](https://todo-list-ecru-one-sqkif20lez.vercel.app/#/todos)

- **Liste des tâches :** `/#/todos`
- **Tâches archivées (Bonus) :** `/#/archives`
- **Gestion d'erreur 404 :** toute autre route inconnue (ex. `/#/404`)

---

## Fonctionnalités

- **Gestion des tâches (CRUD) :**
  - Ajout d'une tâche avec validation (bouton désactivé si le champ est vide).
  - Marquage terminé / non terminé (*toggle*).
  - Édition en ligne au double-clic ou via le bouton *Éditer* (`Entrée` ou perte de focus pour valider, `Échap` pour annuler).
  - Suppression d'une tâche.
- **Filtrage & Statistiques :**
  - Filtres dynamiques (*Toutes / En cours / Terminées*).
  - Compteur en temps réel des tâches terminées et restantes (avec gestion des pluriels).
- **Intégration API externe (`DummyJSON`) :**
  - Hook personnalisé `useTodoApi` utilisant `fetch` et `async/await`.
  - Gestion des états de chargement (`loading`) et d'erreur (`error`).
  - Mises à jour optimistes avec mécanisme de rollback en cas d'échec réseau.
  - Adaptation des données API et gestion des IDs locaux / erreurs `404` de l'API mock.
- **Routage SPA (`HashRouter`) :**
  - Centralisation des chemins dans `src/paths.js`.
  - Redirection automatique de `/` et `/home` vers `/todos`, et page `404` (`PageNotFound`).
- **Internationalisation (i18n avec Lingui) :**
  - Support complet **Français / Anglais** via catalogues `.po` (`src/locales/`).
  - Bascule de langue dynamique (`LangSelector`) avec mise à jour de l'attribut `<html lang>`.
- **Accessibilité & Navigation clavier (WCAG MenuBar) :**
  - Barre de navigation (`Navbar`) conforme au pattern W3C MenuBar (`role="menubar"`, `role="menuitem"`, `aria-haspopup`, `aria-expanded`).
  - Gestion du *roving tabindex* (`tabStopId`), navigation circulaire au clavier (`ArrowRight`, `ArrowLeft`, `ArrowDown`, `ArrowUp`, `Enter`, `Space`, `Escape`, `Tab`) et styles `:focus-visible` contrastés.
- **Archivage des tâches (Bonus) :**
  - Archivage depuis la liste principale et restauration depuis `/#/archives` (`ArchivedTaskList`), avec préservation de l'état d'archivage lors des synchronisations API.

---

## Architecture du projet

```text
├── eslint.config.js
├── lingui.config.js
├── vite.config.js
├── package.json
└── src/
    ├── components/
    │   ├── ErrorPages/
    │   │   └── PageNotFound.jsx      # Page d'erreur 404
    │   ├── Header/
    │   │   ├── Header.jsx & .css     # En-tête global
    │   │   └── LangSelector.jsx      # Sélecteur de langue FR / EN
    │   ├── Navbar/
    │   │   └── Navbar.jsx & .css     # Menu accessible au clavier (WAI-ARIA MenuBar)
    │   ├── ArchivedTaskList.jsx      # Vue des tâches archivées (Bonus)
    │   ├── TodoForm.jsx              # Formulaire d'ajout + statut API
    │   ├── TodoItem.jsx              # Tâche individuelle (édition, toggle, archive, suppression)
    │   └── TodoList.jsx              # Conteneur principal (filtres, stats, liste)
    ├── contexts/
    │   └── TodoContext.jsx           # Contexte global, actions optimistes et sélecteurs
    ├── hooks/
    │   └── useTodoApi.js             # Custom hook pour les appels à l'API DummyJSON
    ├── locales/
    │   ├── fr/messages.po            # Catalogue de traduction français
    │   └── en/messages.po            # Catalogue de traduction anglais
    ├── reducers/
    │   └── TodoReducer.js            # Gestion centralisée et immuable de l'état
    ├── App.css                       # Styles globaux
    ├── App.jsx                       # Définition des routes
    ├── i18n.js                       # Configuration et activation Lingui
    ├── main.jsx                      # Point d'entrée (HashRouter + I18nProvider)
    └── paths.js                      # Constantes des routes
```

---

## Installation et scripts disponibles

```bash
# 1. Cloner le dépôt
git clone https://github.com/hamzahour/todo-list.git
cd todo-list

# 2. Installer les dépendances
yarn install

# 3. Lancer le serveur de développement
yarn dev

# 4. Vérifier la qualité du code (ESLint)
yarn lint

# 5. Extraire et compiler les traductions (Lingui)
yarn extract
yarn compile

# 6. Compiler pour la production
yarn build
```

---

## Équipe & Organisation

Projet réalisé en binôme (méthode Agile avec suivi Kanban sur GitHub Projects) :
- **Hamza HOUR** — Architecture composants, Routage (`HashRouter`), Page 404, Archivage (`ArchivedTaskList`), Déploiement continu (Vercel).
- **Reda SARSRI** — API Hook (`useTodoApi`), Contexte/Reducer, Internationalisation (`Lingui`) & Accessibilité clavier (`Navbar`).