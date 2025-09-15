/**
 * Gestion de l'affichage des recettes par catégorie
 */
document.addEventListener('DOMContentLoaded', function() {
    // Données des recettes par catégorie (toutes les sections sont conservées)
    const recipesByCategory = {
        'entrees.html': [
            {
                title: "Velouté de Potimarron",
                description: "Un classique automnal revisité avec une touche de noisette torréfiée.",
                tags: "automne végétarien potimarron"
            },
            {
                title: "Tartare de Saumon",
                description: "Fraîcheur et élégance pour un apéritif raffiné.",
                tags: "apéritif poisson saumon"
            },
            {
                title: "Salade César",
                description: "La recette traditionnelle avec laitue croquante, poulet grillé et sauce onctueuse.",
                tags: "été frais poulet classique"
            },
            {
                title: "Ravioles de Courgettes à la Truite Fumée",
                description: "Des ravioles légères et gourmandes, parfaites pour un repas estival.",
                tags: "été frais poisson légumes"
            },
            {
                title: "Bruschettas Tomate-Mozzarella",
                description: "Un classique italien revisité en version mini pour l'apéritif.",
                tags: "italien tomate mozzarella apéritif"
            }
        ],
        'plats.html': [
            {
                title: "Lasagnes aux Légumes du Soleil",
                description: "Un plat estival léger et savoureux, riche en légumes et sans béchamel.",
                tags: "végétarien légumes lasagnes été"
            },
            {
                title: "Magrets de Canard Marinés au Barbecue",
                description: "Des magrets fondants et parfumés, marinés dans une sauce équilibrée et grillés à la perfection.",
                tags: "canard barbecue été"
            }
        ],
        'desserts.html': [
            {
                title: "Cookies",
                description: "Des cookies moelleux aux pépites de chocolat, parfaits pour le goûter ou le dessert.",
                tags: "cookie chocolat goûter"
            },
            {
                title: "Tiramisu",
                description: "Un dessert italien onctueux et raffiné, à base de mascarpone, café et cacao.",
                tags: "italien tiramisu café mascarpone"
            },
            {
                title: "Fondant au Chocolat",
                description: "Un dessert riche et fondant, avec un cœur coulant, pour les amateurs de chocolat intense.",
                tags: "chocolat gâteau fondant"
            },
            {
                title: "Génoise",
                description: "Une génoise légère et aérée, base idéale pour les gâteaux.",
                tags: "gâteau léger rapide"
            },
            {
                title: "Paris-Brest",
                description: "Un classique français à la praliné, en forme de couronne.",
                tags: "pâtisserie praliné français"
            },
            {
                title: "Praliné",
                description: "Une pâte à tartiner ou garniture onctueuse à base de noisettes et amandes.",
                tags: "praliné noisette amande"
            }
        ],
        'boissons.html': [],
        'sauces-epices.html': [],
        'apero-dinatoire.html': []
    };

    // Rendre recipesByCategory accessible globalement
    window.recipesByCategory = recipesByCategory;

    // Affichage des recettes par catégorie
    const path = window.location.pathname.split('/').pop();
    if (recipesByCategory[path]) {
        const container = document.getElementById('recipes');
        if (container) {
            container.innerHTML = '';
            recipesByCategory[path].forEach(recipe => {
                const recipeCard = document.createElement('article');
                recipeCard.className = 'recipe-card fade-in';
                recipeCard.dataset.tags = recipe.tags;
                recipeCard.innerHTML = `
                    <div class="recipe-card-content">
                        <h3>${recipe.title}</h3>
                        <p>${recipe.description}</p>
                        <a href="#" class="btn">Voir la recette</a>
                    </div>
                `;
                container.appendChild(recipeCard);
            });
        }
    }
});
