document.addEventListener('DOMContentLoaded', () => {
    const recipesByCategory = {
        'entrees': [{
            title: "Velouté de Potimarron",
            description: "Un classique automnal revisité avec une touche de noisette torréfiée.",
            link: "../recipes/veloute-potimarron.html",
            tags: "automne végétarien potimarron"
        }, {
            title: "Tartare de Saumon",
            description: "Fraîcheur et élégance pour un apéritif raffiné.",
            link: "../recipes/tartare-saumon.html",
            tags: "apéritif tartare"
        }, {
            title: "Bruschetta Tomate-Mozzarella",
            description: "Un incontournable italien, simple et gourmand.",
            link: "../recipes/bruschetta-tomate.html",
            tags: "été frais"
        }, {
            title: "Salade César",
            description: "La recette traditionnelle avec laitue croquante, poulet grillé et sauce onctueuse.",
            link: "../recipes/salade-cesar.html",
            tags: "été frais poulet classique"
        }, {
            title: "Ravioles de courgettes à la truite fumée",
            description: "Des ravioles légères et gourmandes, parfaites pour un repas estival.",
            link: "../recipes/raviole-courgette-truite.html",
            tags: "été frais poisson légumes"
        }],
        'plats': [{
            title: "Lasagnes aux légumes du soleil",
            description: "Un plat estival léger et savoureux, riche en légumes et sans béchamel.",
            link: "../recipes/lasagne-legumes-soleil.html",
            tags: "lasagnes légumes été"
        }, {
            title: "Magrets de canard marinés au barbecue",
            description: "Des magrets fondants et parfumés, marinés dans une sauce équilibrée et grillés à la perfection.",
            link: "../recipes/magret-canard-marine.html",
            tags: "canard barbecue été"
        }],
        'desserts': [{
            title: "Cookies",
            description: "Des cookies moelleux aux pépites de chocolat, parfaits pour le goûter ou le dessert.",
            link: "../recipes/cookies.html",
            tags: "chocolat cookies"
        }, {
            title: "Tiramisu",
            description: "Un dessert italien onctueux et raffiné, à base de mascarpone, café et cacao.",
            link: "../recipes/tiramisu.html",
            tags: "tiramisu café"
        }, {
            title: "Fondant au Chocolat",
            description: "Un dessert riche et fondant, avec un cœur coulant, pour les amateurs de chocolat intense.",
            link: "../recipes/fondant-chocolat.html",
            tags: "chocolat fondant"
        }, {
            title: "Génoise",
            description: "Une génoise légère et aérée, base idéale pour les gâteaux.",
            link: "../recipes/genoise.html",
            tags: "génoise gâteau"
        }, {
            title: "Paris-Brest",
            description: "Un classique français à la praliné, en forme de couronne.",
            link: "../recipes/paris-brest.html",
            tags: "paris-brest praliné"
        }, {
            title: "Praliné",
            description: "Une pâte à tartiner ou garniture onctueuse à base de noisettes et amandes.",
            link: "../recipes/praline.html",
            tags: "praliné noisette"
        }],
        'boissons': [{
            title: "Mojito Fraise",
            description: "Une version sans alcool du classique, pleine de fraîcheur et de saveurs fruitées.",
            link: "../recipes/mojito-fraise.html",
            tags: "cocktail été sans-alcool"
        }, {
            title: "Café glacé maison",
            description: "La boisson parfaite pour se rafraîchir tout en profitant d'une note de café intense.",
            link: "../recipes/cafe-glace.html",
            tags: "café dessert gourmand"
        }],
        'sauces-epices': [{
            title: "Sauce Hollandaise",
            description: "Une sauce onctueuse et riche, parfaite pour accompagner poissons et légumes.",
            link: "../recipes/sauce-hollandaise.html",
            tags: "sauce classique"
        }, {
            title: "Vinaigrette maison",
            description: "La recette de base pour une vinaigrette simple et savoureuse.",
            link: "../recipes/vinaigrette-maison.html",
            tags: "sauce salade basique"
        }],
        'apero-dinatoire': [{
            title: "Bruschettas Tomate-Mozzarella",
            description: "Un classique italien revisité en version mini pour l'apéritif.",
            link: "../recipes/bruschetta-tomate.html",
            tags: "apéritif végétarien italien"
        }, {
            title: "Verres de Tartare de Saumon",
            description: "Une présentation élégante et fraîche pour un apéritif raffiné.",
            link: "../recipes/tartare-saumon.html",
            tags: "apéritif poisson frais"
        }]
    };

    const recipesContainer = document.getElementById('recipes');

    function getCategoryFromUrl() {
        const pathSegments = window.location.pathname.split('/');
        const categoryFile = pathSegments[pathSegments.length - 1];
        if (categoryFile === 'index.html' || categoryFile === '') {
            return 'all';
        }
        return categoryFile.replace('.html', '');
    }

    function getAllRecipes() {
        let allRecipes = [];
        for (const category in recipesByCategory) {
            allRecipes = allRecipes.concat(recipesByCategory[category]);
        }
        return allRecipes;
    }

    function createRecipeCard(recipe) {
        const article = document.createElement('article');
        article.className = 'recipe-card fade-in';
        article.setAttribute('data-tags', recipe.tags);
        
        const content = `
            <div class="recipe-card-content">
                <h3>${recipe.title}</h3>
                <p>${recipe.description}</p>
                <a href="${recipe.link}" class="btn">Voir la recette</a>
            </div>
        `;
        
        article.innerHTML = content;
        return article;
    }

    function loadRecipes(recipesToDisplay) {
        if (recipesContainer) {
            recipesContainer.innerHTML = '';
            if (recipesToDisplay.length === 0) {
                recipesContainer.innerHTML = '<p class="placeholder-text">Aucune recette trouvée.</p>';
            } else {
                recipesToDisplay.forEach(recipe => {
                    const card = createRecipeCard(recipe);
                    recipesContainer.appendChild(card);
                });
            }
        }
    }
    
    // Fonction de recherche
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            performSearch();
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        const allRecipes = getAllRecipes();
        const filteredRecipes = allRecipes.filter(recipe => {
            return recipe.title.toLowerCase().includes(query) || recipe.tags.toLowerCase().includes(query);
        });
        loadRecipes(filteredRecipes);
    }

    // Chargement initial des recettes en fonction de la page
    const currentCategory = getCategoryFromUrl();
    if (currentCategory === 'all') {
        // Ne charge rien sur la page d'accueil par défaut
    } else {
        const recipes = recipesByCategory[currentCategory];
        if (recipes) {
             loadRecipes(recipes);
        } else {
            console.error('Catégorie de recettes non trouvée : ' + currentCategory);
            recipesContainer.innerHTML = '<p class="placeholder-text">Catégorie non trouvée.</p>';
        }
    }
});