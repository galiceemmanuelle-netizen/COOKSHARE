

// ==========================================
// COOKSHARE - APPLICATION DE RECETTES
// ==========================================


// 1. BASE DE DONNÉES DES RECETTES

const recipes = [
    {
        id: 1,
        name: "Poulet rôti aux légumes",
        category: "Plats",
        time: 45,
        difficulty: "Facile",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600",
        description: "Un délicieux poulet rôti accompagné de légumes.",
        servings: 4,
        budget: "12 000 FCFA",
        ingredients: [
            "1 poulet entier",
            "3 carottes",
            "2 pommes de terre",
            "1 oignon",
            "2 cuillères d'huile",
            "Sel et poivre"
        ],
        instructions: [
            "Préchauffer le four à 180°C.",
            "Laver et découper les légumes.",
            "Assaisonner le poulet.",
            "Disposer le poulet et les légumes dans un plat.",
            "Enfourner jusqu'à ce que le poulet soit bien cuit."
        ]
    },

    {
        id: 2,
        name: "Salade fraîche méditerranéenne",
        category: "Entrées",
        time: 20,
        difficulty: "Facile",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
        description: "Une salade colorée et rafraîchissante.",
        servings: 2,
        budget: "4 000 FCFA",
        ingredients: [
            "2 tomates",
            "1 concombre",
            "1 oignon rouge",
            "100 g de feta",
            "Huile d'olive",
            "Sel et poivre"
        ],
        instructions: [
            "Laver les légumes.",
            "Découper les tomates et le concombre.",
            "Émincer l'oignon.",
            "Ajouter la feta.",
            "Assaisonner et mélanger."
        ]
    },

    {
        id: 3,
        name: "Pâtes crémeuses",
        category: "Plats",
        time: 30,
        difficulty: "Facile",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
        description: "Des pâtes onctueuses et savoureuses.",
        servings: 2,
        budget: "3 500 FCFA",
        ingredients: [
            "200 g de pâtes",
            "20 cl de crème fraîche",
            "1 oignon",
            "Du fromage râpé",
            "Sel et poivre"
        ],
        instructions: [
            "Faire cuire les pâtes.",
            "Faire revenir l'oignon dans une poêle.",
            "Ajouter la crème fraîche.",
            "Incorporer les pâtes égouttées.",
            "Ajouter le fromage et servir."
        ]
    },

    {
        id: 4,
        name: "Gâteau au chocolat",
        category: "Desserts",
        time: 60,
        difficulty: "Moyen",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
        description: "Un gâteau moelleux pour les amateurs de chocolat.",
        servings: 6,
        budget: "5 000 FCFA",
        ingredients: [
            "200 g de chocolat noir",
            "150 g de beurre",
            "3 œufs",
            "100 g de sucre",
            "80 g de farine"
        ],
        instructions: [
            "Préchauffer le four à 180°C.",
            "Faire fondre le chocolat et le beurre.",
            "Battre les œufs avec le sucre.",
            "Ajouter la farine et le chocolat fondu.",
            "Verser dans un moule et cuire environ 30 minutes."
        ]
    },

    {
        id: 5,
        name: "Smoothie aux fruits",
        category: "Boissons",
        time: 10,
        difficulty: "Facile",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600",
        description: "Une boisson fruitée, fraîche et pleine de saveurs.",
        servings: 2,
        budget: "2 500 FCFA",
        ingredients: [
            "1 banane",
            "1 mangue",
            "1 orange",
            "200 ml de lait",
            "Quelques glaçons"
        ],
        instructions: [
            "Éplucher et découper les fruits.",
            "Mettre les fruits dans un mixeur.",
            "Ajouter le lait et les glaçons.",
            "Mixer jusqu'à obtenir une texture lisse.",
            "Servir frais."
        ]
    },

    {
        id: 6,
        name: "Croissants maison",
        category: "Pâtisseries",
        time: 90,
        difficulty: "Difficile",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600",
        description: "De délicieux croissants croustillants faits maison.",
        servings: 8,
        budget: "4 500 FCFA",
        ingredients: [
            "250 g de farine",
            "125 g de beurre",
            "120 ml de lait",
            "30 g de sucre",
            "5 g de levure boulangère",
            "1 pincée de sel"
        ],
        instructions: [
            "Mélanger la farine, le sucre, la levure et le sel.",
            "Ajouter le lait et pétrir.",
            "Incorporer le beurre.",
            "Former les croissants.",
            "Laisser lever puis cuire au four."
        ]
    }
];


// 2. RÉCUPÉRATION DES ÉLÉMENTS HTML

const recipeGrid = document.getElementById("recipeGrid");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const difficultyFilter = document.getElementById("difficultyFilter");
const timeFilter = document.getElementById("timeFilter");
const categoryButtons = document.querySelectorAll(".category-item");


// 3. GESTION DES FAVORIS

let favorites = [];

try {
    favorites = JSON.parse(localStorage.getItem("cookshareFavorites")) || [];
} catch (error) {
    favorites = [];
}

function saveFavorites() {
    localStorage.setItem("cookshareFavorites", JSON.stringify(favorites));
}


// 4. FILTRES

let selectedCategory = "";

function getFilteredRecipes() {

    let filtered = recipes;

    // Recherche par nom
    if (searchInput && searchInput.value.trim() !== "") {
        const search = searchInput.value.toLowerCase().trim();

        filtered = filtered.filter(recipe =>
            recipe.name.toLowerCase().includes(search)
        );
    }

    // Catégorie
    if (selectedCategory !== "") {
        filtered = filtered.filter(recipe =>
            recipe.category === selectedCategory
        );
    }

    // Difficulté
    if (difficultyFilter && difficultyFilter.value !== "") {
        filtered = filtered.filter(recipe =>
            recipe.difficulty === difficultyFilter.value
        );
    }

    // Temps de préparation
    if (timeFilter && timeFilter.value !== "") {

        const selectedTime = Number(
            timeFilter.value.replace(/\D/g, "")
        );

        if (!Number.isNaN(selectedTime)) {
            filtered = filtered.filter(recipe =>
                recipe.time < selectedTime
            );
        }
    }

    return filtered;
}


// 5. AFFICHAGE DES RECETTES

function displayRecipes(recipeList) {

    if (!recipeGrid) return;

    recipeGrid.innerHTML = "";

    if (recipeList.length === 0) {
        recipeGrid.innerHTML = "<p>Aucune recette trouvée.</p>";
        return;
    }

    recipeList.forEach(recipe => {

        const isFavorite = favorites.includes(recipe.id);

        const card = document.createElement("article");

        card.className = "recipe-card";
        card.dataset.id = recipe.id;

        card.innerHTML = `
            <img
                src="${recipe.image}"
                alt="${recipe.name}"
                onerror="this.style.display='none'"
            >

            <div class="recipe-info">

                <span class="recipe-category">
                    ${recipe.category}
                </span>

                <h3>${recipe.name}</h3>

                <div class="recipe-details">
                    <span>⏱ ${recipe.time} min</span>
                    <span>${recipe.difficulty}</span>
                </div>

                <div class="recipe-rating">
                    ⭐ ${recipe.rating}/5
                </div>

                <button
                    class="favorite-button ${isFavorite ? "active" : ""}"
                    data-id="${recipe.id}"
                    type="button">
                    ${isFavorite ? "♥ Retirer des favoris" : "♡ Ajouter aux favoris"}
                </button>

                <button
                    class="details-button"
                    data-id="${recipe.id}"
                    type="button">
                    Voir la recette
                </button>

            </div>
        `;

        recipeGrid.appendChild(card);

    });
}


// 6. ACTUALISATION DES RECETTES

function updateRecipes() {
    displayRecipes(getFilteredRecipes());
}


// 7. RECHERCHE

if (searchInput) {
    searchInput.addEventListener("input", updateRecipes);
}

if (searchButton) {
    searchButton.addEventListener("click", updateRecipes);
}


// 8. CATÉGORIES

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        updateRecipes();

    });

});


// 9. FILTRE DE DIFFICULTÉ

if (difficultyFilter) {
    difficultyFilter.addEventListener("change", updateRecipes);
}


// 10. FILTRE DE TEMPS

if (timeFilter) {
    timeFilter.addEventListener("change", updateRecipes);
}


// 11. CLICS SUR LES CARTES ET LES FAVORIS

if (recipeGrid) {

    recipeGrid.addEventListener("click", function(event) {

        // Gestion des favoris
        const favoriteButton = event.target.closest(".favorite-button");

        if (favoriteButton) {

            const recipeId = Number(favoriteButton.dataset.id);

            if (favorites.includes(recipeId)) {
                favorites = favorites.filter(id => id !== recipeId);
            } else {
                favorites.push(recipeId);
            }

            saveFavorites();
            updateRecipes();

            return;
        }

        // Ouverture de la fiche détaillée
        const detailsButton = event.target.closest(".details-button");

        if (detailsButton) {
            const recipeId = Number(detailsButton.dataset.id);
            showRecipeDetails(recipeId);
        }

    });

}


// 12. FICHE DÉTAILLÉE D'UNE RECETTE

function showRecipeDetails(recipeId) {

    const recipe = recipes.find(item => item.id === recipeId);

    if (!recipe) return;

    // Créer la fenêtre si elle n'existe pas
    let modal = document.getElementById("recipeModal");

    if (!modal) {

        modal = document.createElement("div");
        modal.id = "recipeModal";

        modal.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.7);
            z-index: 9999;
            overflow-y: auto;
            padding: 30px 15px;
        `;

        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div style="
            background: #FFF9EF;
            max-width: 750px;
            margin: auto;
            padding: 25px;
            border-radius: 18px;
            position: relative;
        ">

            <button id="closeRecipeModal" style="
                position: absolute;
                top: 15px;
                right: 15px;
                padding: 8px 12px;
                border: none;
                border-radius: 8px;
                cursor: pointer;
            ">✕ Fermer</button>

            <img
                src="${recipe.image}"
                alt="${recipe.name}"
                style="
                    width: 100%;
                    height: 280px;
                    object-fit: cover;
                    border-radius: 12px;
                "
            >

            <h2>${recipe.name}</h2>

            <p>${recipe.description}</p>

            <p>
                ⏱ ${recipe.time} minutes |
                ${recipe.difficulty} |
                ⭐ ${recipe.rating}/5
            </p>

            <p>
                Portions : ${recipe.servings} personnes
            </p>

            <p>
                Budget estimé : ${recipe.budget}
            </p>

            <h3>Ingrédients</h3>

            <ul>
                ${recipe.ingredients.map(item =>
                    `<li>${item}</li>`
                ).join("")}
            </ul>

            <h3>Préparation</h3>

            <ol>
                ${recipe.instructions.map(item =>
                    `<li style="margin-bottom: 10px;">${item}</li>`
                ).join("")}
            </ol>

        </div>
    `;

    modal.style.display = "block";

    document.getElementById("closeRecipeModal").addEventListener("click", function() {
        modal.remove();
    });

    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.remove();
        }
    });

}


// 13. AFFICHAGE INITIAL

updateRecipes();

console.log("CookShare est opérationnel !");


 // ==========================================
 // 14. GESTION DES COMPTES UTILISATEURS
 // ==========================================

let currentUser = JSON.parse(localStorage.getItem("cookshareUser")) || null;

let users = JSON.parse(localStorage.getItem("cookshareUsers")) || [];

function saveUsers() {
    localStorage.setItem("cookshareUsers", JSON.stringify(users));
}

function saveCurrentUser() {
    localStorage.setItem("cookshareUser", JSON.stringify(currentUser));
}


// 15. CRÉER LES FENÊTRES

function createAccountModal() {

    let modal = document.getElementById("accountModal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "accountModal";

        modal.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.65);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        `;

        document.body.appendChild(modal);
    }

    return modal;
}


// 16. FENÊTRE D'INSCRIPTION

function showRegister() {

    const modal = createAccountModal();

    modal.innerHTML = `
        <div style="
            background: #FFF9EF;
            padding: 30px;
            border-radius: 16px;
            width: 100%;
            max-width: 430px;
            max-height: 90vh;
            overflow-y: auto;
        ">

            <button id="closeAccountModal" style="float:right;">
                ✕
            </button>

            <h2>Créer un compte</h2>
            <p>Rejoins la communauté CookShare !</p>

            <form id="registerForm">

                <input name="name" placeholder="Nom complet" required style="width:100%;padding:12px;margin:8px 0;">

                <input name="email" type="email" placeholder="Adresse e-mail" required style="width:100%;padding:12px;margin:8px 0;">

                <input name="username" placeholder="Nom d'utilisateur" required style="width:100%;padding:12px;margin:8px 0;">

                <input name="password" type="password" placeholder="Mot de passe" required minlength="6" style="width:100%;padding:12px;margin:8px 0;">

                <input name="confirmPassword" type="password" placeholder="Confirmer le mot de passe" required style="width:100%;padding:12px;margin:8px 0;">

                <button type="submit" style="width:100%;padding:13px;background:#71845D;color:white;border:0;border-radius:25px;margin-top:15px;">
                    S'inscrire
                </button>

            </form>

            <p>Déjà membre ?
                <button id="goToLogin">Se connecter</button>
            </p>

            <p id="accountMessage"></p>

        </div>
    `;

    document.getElementById("closeAccountModal").onclick = closeAccountModal;

    document.getElementById("goToLogin").onclick = showLogin;

    document.getElementById("registerForm").addEventListener("submit", function(event) {

        event.preventDefault();

        const form = new FormData(this);

        const name = form.get("name").trim();
        const email = form.get("email").trim().toLowerCase();
        const username = form.get("username").trim();
        const password = form.get("password");
        const confirmPassword = form.get("confirmPassword");

        const message = document.getElementById("accountMessage");

        if (password !== confirmPassword) {
            message.textContent = "Les mots de passe ne correspondent pas.";
            return;
        }

        const existingUser = users.find(user =>
            user.email === email || user.username.toLowerCase() === username.toLowerCase()
        );

        if (existingUser) {
            message.textContent = "Cet e-mail ou ce nom d'utilisateur existe déjà.";
            return;
        }

        users.push({
            name,
            email,
            username,
            password
        });

        saveUsers();

        message.textContent = "Compte créé avec succès !";

        setTimeout(showLogin, 1000);

    });

}


// 17. FENÊTRE DE CONNEXION

function showLogin() {

    const modal = createAccountModal();

    modal.innerHTML = `
        <div style="
            background:#FFF9EF;
            padding:30px;
            border-radius:16px;
            width:100%;
            max-width:430px;
        ">

            <button id="closeAccountModal" style="float:right;">
                ✕
            </button>

            <h2>Connexion</h2>
            <p>Heureux de te retrouver sur CookShare !</p>

            <form id="loginForm">

                <input name="email" type="email" placeholder="Adresse e-mail" required style="width:100%;padding:12px;margin:8px 0;">

                <input name="password" type="password" placeholder="Mot de passe" required style="width:100%;padding:12px;margin:8px 0;">

                <button type="submit" style="width:100%;padding:13px;background:#71845D;color:white;border:0;border-radius:25px;margin-top:15px;">
                    Se connecter
                </button>

            </form>

            <p>Pas encore membre ?
                <button id="goToRegister">Créer un compte</button>
            </p>

            <p id="accountMessage"></p>

        </div>
    `;

    document.getElementById("closeAccountModal").onclick = closeAccountModal;

    document.getElementById("goToRegister").onclick = showRegister;

    document.getElementById("loginForm").addEventListener("submit", function(event) {

        event.preventDefault();

        const form = new FormData(this);

        const email = form.get("email").trim().toLowerCase();
        const password = form.get("password");

        const user = users.find(user =>
            user.email === email && user.password === password
        );

        const message = document.getElementById("accountMessage");

        if (!user) {
            message.textContent = "Adresse e-mail ou mot de passe incorrect.";
            return;
        }

        currentUser = {
            name: user.name,
            email: user.email,
            username: user.username
        };

        saveCurrentUser();

        closeAccountModal();
        updateAccountButtons();

    });

}


// 18. FERMER LES FENÊTRES

function closeAccountModal() {

    const modal = document.getElementById("accountModal");

    if (modal) {
        modal.remove();
    }

}


// 19. METTRE À JOUR LES BOUTONS

function updateAccountButtons() {

    const buttons = document.querySelectorAll("header button");

    buttons.forEach(button => {

        if (button.textContent.trim() === "Connexion") {
            button.textContent = currentUser ? currentUser.username : "Connexion";
            button.onclick = currentUser ? logout : showLogin;
        }

        if (button.textContent.trim() === "S'inscrire") {
            button.style.display = currentUser ? "none" : "";
            button.onclick = showRegister;
        }

    });

}


// 20. DÉCONNEXION

function logout() {

    currentUser = null;

    localStorage.removeItem("cookshareUser");

    updateAccountButtons();

}


// 21. INITIALISATION DES COMPTES

document.addEventListener("DOMContentLoaded", updateAccountButtons);

updateAccountButtons();


// ==========================================
// 22. PUBLICATION DE RECETTES
// ==========================================

// Récupérer les recettes déjà publiées
let publishedRecipes = [];

try {
    publishedRecipes = JSON.parse(
        localStorage.getItem("cooksharePublishedRecipes")
    ) || [];
} catch (error) {
    publishedRecipes = [];
}

// Ajouter les recettes sauvegardées au catalogue
recipes.push(...publishedRecipes);

// Actualiser le catalogue
updateRecipes();


// 23. OUVRIR LE FORMULAIRE DE PUBLICATION

function showPublishRecipe() {

    if (!currentUser) {
        alert("Connecte-toi pour pouvoir publier une recette.");
        showLogin();
        return;
    }

    let modal = document.getElementById("publishModal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "publishModal";

        modal.style.cssText = `
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.7);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            overflow-y: auto;
        `;

        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div style="
            background: #FFF9EF;
            padding: 30px;
            border-radius: 16px;
            width: 100%;
            max-width: 600px;
            max-height: 90vh;
            overflow-y: auto;
        ">

            <button type="button" id="closePublishModal" style="float:right;">
                ✕ Fermer
            </button>

            <h2>Partager une recette</h2>

            <p>Fais découvrir tes talents culinaires à la communauté !</p>

            <form id="publishRecipeForm">

                <label>Nom de la recette</label>
                <input name="name" required placeholder="Ex : Lasagnes maison" style="width:100%;padding:12px;margin:8px 0;">

                <label>Catégorie</label>
                <select name="category" required style="width:100%;padding:12px;margin:8px 0;">
                    <option value="">Choisir une catégorie</option>
                    <option>Entrées</option>
                    <option>Plats</option>
                    <option>Desserts</option>
                    <option>Boissons</option>
                    <option>Pâtisseries</option>
                </select>

                <label>Description</label>
                <textarea name="description" required placeholder="Présente ta recette..." style="width:100%;padding:12px;margin:8px 0;"></textarea>

                <label>Photo de la recette (facultatif)</label>
                <input name="image" type="file" accept="image/*" style="width:100%;padding:12px;margin:8px 0;">

                <label>Temps de préparation (minutes)</label>
                <input name="time" type="number" min="1" required placeholder="Ex : 30" style="width:100%;padding:12px;margin:8px 0;">

                <label>Difficulté</label>
                <select name="difficulty" required style="width:100%;padding:12px;margin:8px 0;">
                    <option value="">Choisir</option>
                    <option>Facile</option>
                    <option>Moyen</option>
                    <option>Difficile</option>
                </select>

                <label>Nombre de personnes</label>
                <input name="servings" type="number" min="1" required placeholder="Ex : 4" style="width:100%;padding:12px;margin:8px 0;">

                <label>Budget estimé</label>
                <input name="budget" placeholder="Ex : 5 000 FCFA" style="width:100%;padding:12px;margin:8px 0;">

                <label>Ingrédients (un ingrédient par ligne)</label>
                <textarea name="ingredients" required placeholder="200 g de farine&#10;2 œufs&#10;100 g de sucre" style="width:100%;padding:12px;margin:8px 0;"></textarea>

                <label>Étapes de préparation (une étape par ligne)</label>
                <textarea name="instructions" required placeholder="Mélanger les ingrédients.&#10;Faire cuire au four." style="width:100%;padding:12px;margin:8px 0;"></textarea>

                <button type="submit" style="
                    width:100%;
                    padding:14px;
                    background:#71845D;
                    color:white;
                    border:0;
                    border-radius:25px;
                    margin-top:15px;
                    cursor:pointer;
                ">
                    Publier ma recette
                </button>

                <p id="publishMessage"></p>

            </form>

        </div>
    `;

    document.getElementById("closePublishModal").onclick = function() {
        modal.remove();
    };


    // 24. ENREGISTRER LA RECETTE

    document.getElementById("publishRecipeForm").addEventListener("submit", function(event) {

        event.preventDefault();

        const form = new FormData(this);

        const imageFile = form.get("image");

        const recipeImage = imageFile && imageFile.size > 0
            ? imageFile
            : null;

        const ingredients = form.get("ingredients")
            .split("\n")
            .map(item => item.trim())
            .filter(item => item !== "");

        const instructions = form.get("instructions")
            .split("\n")
            .map(item => item.trim())
            .filter(item => item !== "");

        if (ingredients.length === 0 || instructions.length === 0) {
            alert("Ajoute au moins un ingrédient et une étape de préparation.");
            return;
        }

        const newRecipe = {
            id: Date.now(),
            name: form.get("name").trim(),
            category: form.get("category"),
            description: form.get("description").trim(),
            time: Number(form.get("time")),
            difficulty: form.get("difficulty"),
            servings: Number(form.get("servings")),
            budget: form.get("budget").trim() || "Non précisé",
            rating: 0,
            image: "",
            ingredients: ingredients,
            instructions: instructions,
            author: currentUser.username
        };

        function saveNewRecipe(imageData) {

            newRecipe.image = imageData;

            publishedRecipes.push(newRecipe);

            try {
                localStorage.setItem(
                    "cooksharePublishedRecipes",
                    JSON.stringify(publishedRecipes)
                );

                recipes.push(newRecipe);

                updateRecipes();

                modal.remove();

                alert("Félicitations ! Ta recette a été publiée.");

            } catch (error) {

                publishedRecipes.pop();

                alert("Impossible d'enregistrer cette recette. Essaie avec une photo plus légère.");

            }
        }

        if (recipeImage) {

            if (recipeImage.size > 1024 * 1024) {
                alert("Choisis une photo de moins de 1 Mo.");
                return;
            }

            const reader = new FileReader();

            reader.onload = function() {
                saveNewRecipe(reader.result);
            };

            reader.onerror = function() {
                alert("Impossible de lire cette photo.");
            };

            reader.readAsDataURL(recipeImage);

        } else {

            saveNewRecipe("");

        }

    });

}


// 25. ACTIVER LE BOUTON PARTAGER UNE RECETTE

const shareRecipeButtons = document.querySelectorAll("button");

shareRecipeButtons.forEach(button => {

    if (button.textContent.trim().includes("Partager une recette")) {
        button.addEventListener("click", showPublishRecipe);
    }

});

