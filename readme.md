
---

## 🛠 Prérequis Techniques
- **Langages** : HTML5, CSS3, JavaScript (ES6+)
- **Outils** :
  - Éditeur de texte (Bloc-notes, VS Code, etc.)
  - Navigateur moderne (Chrome, Firefox, Edge) pour les tests
- **Dépendances externes** :
  - [Google Fonts](https://fonts.google.com/) : Montserrat (texte), Playfair Display (titres)
  - [Font Awesome](https://fontawesome.com/) : Icônes minimalistes
- **Bonnes pratiques** :
  - Pas d’images/photos (design épuré)
  - Variables CSS globales (`:root`) pour la maintenance des couleurs
  - Code commenté et organisé en sections logiques

---

## 🔧 Workflows et Procédures

### 1. Ajouter une Nouvelle Recette
1. **Créer le fichier HTML** :
   - Dupliquer un fichier existant dans `/recipes/` (ex: `poulet-roti.html`) et le renommer (ex: `nouvelle-recette.html`).
   - Mettre à jour le titre, la description, et les sections (ingrédients, étapes, astuces).
2. **Intégrer la recette dans le hub correspondant** :
   - Ouvrir le fichier hub (ex: `desserts.html`, `plats.html`) et ajouter un lien vers la nouvelle recette dans la liste appropriée.
   - Exemple :
     ```html
     <li><a href="recipes/nouvelle-recette.html">Nouvelle Recette</a></li>
     ```
3. **Mettre à jour `recipe.js`** :
   - Ajouter les données de la recette (nom, catégorie, ingrédients, etc.) dans le tableau `recipes` pour la fonctionnalité de recherche.
   - Exemple :
     ```javascript
     {
       id: "nouvelle-recette",
       title: "Nouvelle Recette",
       category: "desserts",
       ingredients: ["Ingrédient 1", "Ingrédient 2"],
       steps: ["Étape 1", "Étape 2"]
     }
     ```
4. **Vérifier la compatibilité** :
   - Tester l’affichage et les fonctionnalités (ajustement des quantités, responsive) sur mobile et desktop.

---

### 2. Modifier une Recette Existante
1. **Éditer le fichier HTML** :
   - Ouvrir le fichier de la recette dans `/recipes/` et apporter les modifications nécessaires.
2. **Mettre à jour `recipe.js`** (si nécessaire) :
   - Modifier les données associées (ingrédients, étapes) pour refléter les changements.

---

### 3. Supprimer une Recette
1. **Supprimer le fichier HTML** :
   - Retirer le fichier de la recette du dossier `/recipes/`.
2. **Mettre à jour les hubs** :
   - Supprimer le lien correspondant dans le fichier hub (ex: `desserts.html`).
3. **Mettre à jour `recipe.js`** :
   - Retirer les données de la recette du tableau `recipes`.

---

### 4. Gérer les Recettes Favorites
1. **Ajouter/Retirer une recette des favoris** :
   - Modifier le tableau `favoriteRecipes` dans `main.js` avec les IDs des recettes concernées.
   - Exemple :
     ```javascript
     const favoriteRecipes = ["poulet-roti", "tarte-pommes", "nouvelle-recette"];
     ```
2. **Vérifier `favorites.html`** :
   - Le contenu est généré dynamiquement à partir de `main.js`.

---

### 5. Maintenance Générale
- **Clean Code** :
  - Respecter l’indentation et les commentaires existants.
  - Éviter les doublons de code (ex: réutiliser les classes CSS).
- **Accessibilité** :
  - Vérifier les contrastes de couleurs et la lisibilité des textes.
  - Utiliser des balises sémantiques (`<section>`, `<article>`, etc.).
- **Responsive** :
  - Tester systématiquement les modifications sur mobile, tablette et desktop.

---

## 📝 Conventions de Code
- **HTML** :
  - Balises en minuscules, attributs entre guillemets.
  - Structure claire avec sections (`<header>`, `<main>`, `<footer>`).
- **CSS** :
  - Nommage des classes en kebab-case (ex: `.recipe-card`).
  - Utiliser les variables CSS pour les couleurs et polices.
- **JavaScript** :
  - Fonctions nommées et commentées.
  - Éviter les variables globales inutiles.

---

## 🚀 Déploiement
- **Hébergement** :
  - Le projet est statique : compatible avec GitHub Pages, Netlify, Vercel, etc.
  - Déposer les fichiers à la racine du serveur (pas de backend requis).
- **Mise à jour** :
  - Pousser les modifications sur la branche `main` (si utilisation de Git).

---

## 💡 Astuces et Rappels
- **Pas d’images** : Utiliser des icônes (Font Awesome) ou des encadrés colorés pour illustrer.
- **Animations** : Limiter aux transitions douces (ex: `transition: 0.3s ease`).
- **SEO** :
  - Remplir les métadonnées (`<meta>`) dans chaque fichier HTML.
  - Utiliser des titres et descriptions uniques pour chaque recette.

---

## 📞 Support et Contact
Pour toute question ou suggestion :
- **Email** : contact@tonmail.com

---
*© 2025 Romain L. – Tous droits réservés.*
