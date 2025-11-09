// ----------------------------
// DOM Elements
// ----------------------------

const searchInput = document.querySelector("#search");
const searchBtn = document.querySelector(".searchBtn");
const searchForm = document.querySelector("form");
const filterButtons = document.querySelectorAll(".filter-btn");
const recipeContainer = document.querySelector(".recipes-container");
const recipeContainerHeader = document.querySelector(".container-header h1");
const errorText = document.querySelector(".text_error");
const mobileNavbarIcon = document.querySelector(".mobile-navbar-icon");
const mobileNavbar = document.querySelector(".mobile-navbar");
const mobileNavLinks = document.querySelectorAll(".mobile_link");
const logoImg = document.querySelector(".logo-img img");
const logoText = document.querySelector(".logo-img h2");
const browseBtn = document.querySelector(".browse");
const sidebarBtn = document.querySelector(".favourites-bar");
const favoriteContainer = document.querySelector(".favorites-container");
const sideBar = document.querySelector(".left-sidebar");

let favouritesArray = [];
let recipesArray = [];

// ----------------------------
// FETCH FUNCTIONS
// ----------------------------

// Fetch data from TheMealDB API based on search term
const fetchData = async function (searchValue) {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchValue}`
    );
    if (!response.ok) throw new Error("Problem fetching data");
    const recipeData = await response.json();
    recipesArray = recipeData.meals;
    console.log(recipesArray);
    if (!recipesArray) {
      errorText.classList.remove("hidden");
      recipeContainer.innerHTML = "";
      return;
    }
    errorText.classList.add("hidden");
    renderRecipes();
  } catch (err) {
    console.error("Error", err);
    errorText.classList.remove("hidden");
  }
};

// Fetch filtered recipes by category
const fetchFilteredData = async function (category) {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    if (!response.ok) throw new Error("Problem fetching data");
    const recipeData = await response.json();
    recipesArray = recipeData.meals;
    console.log(recipesArray);
    if (!recipesArray) {
      errorText.classList.remove("hidden");
      recipeContainer.innerHTML = "";
      return;
    }
    errorText.classList.add("hidden");
    renderRecipes();
  } catch (err) {
    console.error("Error", err);
    errorText.classList.remove("hidden");
  }
};

// ----------------------------
// RENDER FUNCTION
// ----------------------------

// Render recipes on the main container
const renderRecipes = function () {
  recipeContainer.innerHTML = "";
  recipesArray.forEach((recipe) => {
    const recipeCard = document.createElement("div");
    recipeCard.classList.add("recipe-card");
    recipeCard.dataset.id = recipe.idMeal;
    recipeCard.innerHTML = `
      <img src="${recipe.strMealThumb}" class="recipe-img" alt="${recipe.strMeal}" />
      <div class="recipe-content">
        <div class="recipe-header">
          <h3>${recipe.strMeal}</h3>
        </div>
        <div class="search-btn">
          <button class="addToFavourites" type="button">Add To Favourites</button>
        </div>
      </div>
    `;
    recipeContainer.appendChild(recipeCard);
  });
};

// ----------------------------
// EVENT LISTENERS
// ----------------------------

// Handle search form submission
searchForm.addEventListener("submit", function (e) {
  e.preventDefault();
  filterButtons.forEach((link) => {
    link.classList.remove("active");
  });
  const searchValue = searchInput.value.toLowerCase().trim();
  fetchData(searchValue);
});

// Handle filter button clicks
filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    filterButtons.forEach((button) => button.classList.remove("active"));
    btn.classList.add("active");
    const category = btn.dataset.category;
    fetchFilteredData(category);
  });
});

// Add selected recipe to favorites
recipeContainer.addEventListener("click", function (clickEvent) {
  if (clickEvent.target.classList.contains("addToFavourites")) {
    const recipeCard = clickEvent.target.closest(".recipe-card");
    if (!recipeCard) return;
    const recipeCardID = recipeCard.dataset.id;
    if (favouritesArray.some((recipe) => recipe.idMeal === recipeCardID)) {
      alert("Recipe already in favorites");
      return;
    }
    fetchFullRecipe(recipeCardID);
  }
});

// Fetch full recipe details when adding to favorites
const fetchFullRecipe = async function (recipeID) {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeID}`
    );
    const data = await response.json();
    const fullRecipe = data.meals[0];
    console.log(fullRecipe);
    favouritesArray.push(fullRecipe);
    renderFavorites();
  } catch (err) {
    console.error(err);
  }
};

// Toggle sidebar visibility
sidebarBtn.addEventListener("click", function () {
  sideBar.classList.toggle("hidden");
});

// Render favorites in the sidebar
const renderFavorites = function () {
  favoriteContainer.innerHTML = "";
  if (favouritesArray.length === 0) {
    favoriteContainer.innerHTML = '<p class="no-favorites">No favorites yet!</p>';
    return;
  }
  favouritesArray.forEach((recipe) => {
    const recipeFavoriteCard = document.createElement("div");
    recipeFavoriteCard.classList.add("favorite-item");
    recipeFavoriteCard.dataset.id = recipe.idMeal;
    recipeFavoriteCard.innerHTML = `
      <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}" />
      <div class="favorite-info">
        <h4>${recipe.strMeal}</h4>
        <button class="remove-btn">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
    favoriteContainer.appendChild(recipeFavoriteCard);
  });
};

// ----------------------------
// MODAL FUNCTIONS
// ----------------------------

// Fetch recipe data and populate modal
const fetchModalData = async function (recipeId) {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
    );
    const data = await response.json();
    const recipe = data.meals[0];
    console.log(recipe);
    modalImage.src = recipe.strMealThumb;
    modalImage.alt = recipe.strMeal;
    modalTitle.textContent = recipe.strMeal;
    modalCategory.textContent = recipe.strCategory;
    modalArea.textContent = recipe.strArea;
    instructionsText.textContent = recipe.strInstructions;
    ingredientsList.innerHTML = "";
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measureIngredient = recipe[`strMeasure${i}`];
      const li = document.createElement("li");
      li.textContent = `${ingredient} ${measureIngredient}`;
      ingredientsList.append(li);
    }
  } catch (err) {
    console.error("Error", err);
  }
};

// -------------------------
// MODAL ELEMENTS & EVENTS
// -------------------------

const modalOverlay = document.querySelector(".modal-overlay");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalArea = document.getElementById("modal-area");
const ingredientsList = document.getElementById("ingredients-list");
const instructionsText = document.getElementById("instructions-text");
const closeModalBtn = document.querySelector(".close-modal");

// Open modal when recipe card is clicked
recipeContainer.addEventListener("click", function (clickEvent) {
  const recipeCard = clickEvent.target.closest(".recipe-card");
  const addToFavourites = clickEvent.target.closest(".addToFavourites");
  if (!recipeCard || addToFavourites) return;
  const recipeCardID = recipeCard.dataset.id;
  fetchModalData(recipeCardID);
  modalOverlay.classList.remove("hidden");
});

// Close modal button click
closeModalBtn.addEventListener("click", function () {
  modalOverlay.classList.add("hidden");
});

// Open modal from favorites sidebar
sideBar.addEventListener("click", function (clickEvent) {
  if (clickEvent.target.closest(".remove-btn")) return;
  const recipeFavorite = clickEvent.target.closest(".favorite-item");
  if (!recipeFavorite) return;
  const recipeID = recipeFavorite.dataset.id;
  fetchModalData(recipeID);
  modalOverlay.classList.remove("hidden");
});

// Close modal when clicking overlay
modalOverlay.addEventListener("click", function () {
  modalOverlay.classList.add("hidden");
});

// Remove recipe from favorites
favoriteContainer.addEventListener("click", function (clickEvent) {
  if (clickEvent.target.closest(".remove-btn")) {
    const removeBtn = clickEvent.target.closest(".remove-btn");
    const itemInFavorites = removeBtn.closest(".favorite-item");
    const recipeID = itemInFavorites.dataset.id;
    favouritesArray = favouritesArray.filter((recipe) => recipe.idMeal !== recipeID);
    renderFavorites();
    console.log("Deleted recipe: ", recipeID);
  }
});
