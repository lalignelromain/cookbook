/**
 * Gestion de la barre de recherche, du menu mobile et des fonctionnalités communes
 */
document.addEventListener('DOMContentLoaded', function() {
    // 1. Récupération des recettes depuis recipe.js
    let allRecipes = [];
    if (window.recipesByCategory) {
        Object.entries(window.recipesByCategory).forEach(([category, recipes]) => {
            recipes.forEach(recipe => {
                allRecipes.push({
                    title: recipe.title,
                    description: recipe.description,
                    tags: `recette ${recipe.tags}`,
                    category: category,
                    file: recipe.title.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/ /g, '-') + '.html'
                });
            });
        });
    }

    // 2. Gestion de la recherche (uniquement sur l'index)
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        const recipesContainer = document.getElementById('recipes');
        const placeholder = document.getElementById('search-placeholder');
        const searchInput = document.getElementById('searchInput');

        if (!recipesContainer || !placeholder || !searchInput) {
            console.error("Un ou plusieurs éléments manquent : recipesContainer, placeholder ou searchInput.");
        } else {
            // Fonction pour afficher les résultats de recherche
            function displaySearchResults(recipes) {
                recipesContainer.innerHTML = '';
                if (recipes.length === 0) {
                    placeholder.style.display = 'block';
                    placeholder.textContent = searchInput.value.length >= 2 ?
                        "Aucune recette trouvée. Essayez un autre mot-clé." :
                        "Recherchez une recette par titre ou ingrédient...";
                    return;
                }
                placeholder.style.display = 'none';
                recipes.forEach(recipe => {
                    const recipeCard = document.createElement('article');
                    recipeCard.className = 'recipe-card fade-in';
                    recipeCard.dataset.tags = recipe.tags;
                    recipeCard.innerHTML = `
                        <div class="recipe-card-content">
                            <h3>${recipe.title}</h3>
                            <p>${recipe.description}</p>
                            <a href="recipes/${recipe.file}" class="btn">Voir la recette</a>
                        </div>
                    `;
                    recipesContainer.appendChild(recipeCard);
                });
            }

            // Fonction de recherche
            function performSearch(query) {
                if (!query || query.length < 2) {
                    displaySearchResults([]);
                    return;
                }
                const filteredRecipes = allRecipes.filter(recipe =>
                    recipe.title.toLowerCase().includes(query) ||
                    recipe.description.toLowerCase().includes(query) ||
                    recipe.tags.toLowerCase().includes(query)
                );
                displaySearchResults(filteredRecipes);
            }

            // Écouteurs d'événements
            searchInput.addEventListener('input', function() {
                const query = this.value.trim().toLowerCase();
                performSearch(query);
            });
            
            // L'événement keyup peut être simplifié en un simple "Enter"
            searchInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter') {
                    const query = this.value.trim().toLowerCase();
                    performSearch(query);
                }
            });
        }
    }

    // 3. Gestion du menu mobile (ajout de cette section) 🍔
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.getElementById('main-menu');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            // Bascule la classe 'active' pour afficher/masquer le menu
            navLinks.classList.toggle('active');

            // Met à jour l'attribut aria-expanded pour l'accessibilité
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
        });

        // Ferme le menu si l'utilisateur clique sur un lien (expérience mobile)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 4. Bouton "Retour en haut"
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            scrollTopBtn.classList.toggle('show', window.pageYOffset > 300);
        });
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 5. Gestion de la navigation active (mise à jour des sélecteurs)
    const currentPath = window.location.pathname.split('/').pop();
    // On utilise le sélecteur '.nav-link' de notre nouvelle structure
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkPath = link.getAttribute('href').split('/').pop();
        if ((currentPath === '' || currentPath === 'index.html') && linkPath === '#') {
            link.classList.add('active');
        } else if (currentPath === linkPath) {
            link.classList.add('active');
        }
    });
});