import {

    getCategories,
    getAreas,
    getRecipes,
    getRecipesByCategory,
    getRecipesByArea,
    searchRecipes,
    getMealDetails,
    analyzeNutrition,

    getProductCategories,
    getProductsByCategory,
    getProductDetails,
    searchProducts

} from "./api/mealdb.js";



import {

    appState,
    addToFoodLog,
    removeFromFoodLog

} from "./state/appState.js";



import {

    renderCategories,
    renderAreas,
    renderRecipes,
    renderMealDetails,
    renderNutrition,
    renderFoodLog,

    renderProductCategories,
    renderProducts,
    renderProductModal,

    navigateTo

} from "./ui/components.js";





// =======================
// INIT
// =======================


async function init() {


    appState.categories =
        await getCategories();


    renderCategories(appState.categories);



    appState.areas =
        await getAreas();


    renderAreas(appState.areas);




    appState.recipes =
        await getRecipes();


    renderRecipes(appState.recipes);



    renderFoodLog();



    navigateTo("meals");


}


init();








// =======================
// Category Filter
// =======================


document.addEventListener("click", async (e) => {


    const card =
        e.target.closest(".category-card");


    if (card) {


        const category =
            card.dataset.category;



        const recipes =
            await getRecipesByCategory(category);



        renderRecipes(recipes);


    }


});









// =======================
// Area Filter
// =======================


document.addEventListener("click", async (e) => {


    const btn =
        e.target.closest(".area-btn");


    if (btn) {


        const area =
            btn.dataset.area;



        const recipes =
            await getRecipesByArea(area);



        renderRecipes(recipes);


    }


});









// =======================
// Meal Details
// =======================


document.addEventListener("click", async (e) => {


    const card =
        e.target.closest(".recipe-card");


    if (card) {


        const id =
            card.dataset.id;



        const meal =
            await getMealDetails(id);



        renderMealDetails(meal);



        navigateTo("meal-details");



        const nutrition =
            await analyzeNutrition(meal);



        if (nutrition) {


            appState.currentMeal.nutrition =
                nutrition;



            renderNutrition(nutrition);


        }



    }



});









// =======================
// Search Meals
// =======================


const searchInput =
    document.getElementById("search-input");


let timer;



if (searchInput) {


    searchInput.addEventListener("input", function () {


        clearTimeout(timer);



        timer = setTimeout(async () => {


            const value =
                this.value.trim();



            if (value === "") {


                renderRecipes(await getRecipes());


            }

            else {


                renderRecipes(
                    await searchRecipes(value)
                );


            }



        }, 400);



    });


}









// =======================
// All Recipes Button
// =======================


document
    .getElementById("all-recipes-btn")
    ?.addEventListener("click", async () => {


        renderRecipes(
            await getRecipes()
        );


    });











// =======================
// OPEN LOG MEAL MODAL
// =======================


document
    .getElementById("log-meal-btn")
    ?.addEventListener("click", () => {


        if (!appState.currentMeal ||
            !appState.currentMeal.nutrition)

            return;



        const meal =
            appState.currentMeal;



        document.getElementById("modal-meal-name")
            .textContent =
            meal.name;



        document.getElementById("modal-calories")
            .textContent =
            meal.nutrition.perServing.calories + " kcal";



        document.getElementById("modal-protein")
            .textContent =
            meal.nutrition.perServing.protein + " g";



        document.getElementById("modal-carbs")
            .textContent =
            meal.nutrition.perServing.carbs + " g";



        document.getElementById("modal-fat")
            .textContent =
            meal.nutrition.perServing.fat + " g";



        document.getElementById("servings-input")
            .value = 1;



        const modal =
            document.getElementById("log-meal-modal");



        modal.classList.remove("hidden");

        modal.classList.add("flex");


    });










// =======================
// Confirm Meal Log
// =======================


document
    .getElementById("confirm-log-btn")
    ?.addEventListener("click", () => {


        const meal =
            appState.currentMeal;



        const servings =
            Number(
                document.getElementById("servings-input").value
            );



        addToFoodLog({


            type: "recipe",


            name: meal.name,


            thumbnail: meal.thumbnail,


            calories:
                meal.nutrition.perServing.calories * servings,


            protein:
                meal.nutrition.perServing.protein * servings,


            carbs:
                meal.nutrition.perServing.carbs * servings,


            fat:
                meal.nutrition.perServing.fat * servings,


            servings,


            time:
                new Date().toLocaleTimeString([], {
                    hour: "numeric",
                    minute: "2-digit"
                })


        });



        renderFoodLog();



        document
            .getElementById("log-meal-modal")
            .classList.add("hidden");



        navigateTo("food-log");



    });










// Cancel Modal


document
    .getElementById("cancel-log-btn")
    ?.addEventListener("click", () => {


        const modal =
            document.getElementById("log-meal-modal");


        modal.classList.add("hidden");

        modal.classList.remove("flex");


    });









// =======================
// Delete Food Log
// =======================


document.addEventListener("click", (e) => {


    const btn =
        e.target.closest(".delete-meal");


    if (btn) {


        removeFromFoodLog(
            btn.dataset.index
        );



        renderFoodLog();


    }



});










// =======================
// Navigation
// =======================


document
    .getElementById("meals-nav")
    ?.addEventListener("click", (e) => {


        e.preventDefault();

        navigateTo("meals");


    });




document
    .getElementById("products-nav")
    ?.addEventListener("click", (e) => {


        e.preventDefault();

        navigateTo("products");


    });




document
    .getElementById("Log-nav")
    ?.addEventListener("click", (e) => {


        e.preventDefault();

        navigateTo("food-log");


    });





document
    .getElementById("back-to-meals-btn")
    ?.addEventListener("click", () => {


        navigateTo("meals");


    });









// =======================
// PRODUCTS
// =======================


async function loadProducts() {


    const categories =
        await getProductCategories();



    renderProductCategories(categories);


}


loadProducts();









// Product Category


document.addEventListener("click", async (e) => {


    const btn =
        e.target.closest(".product-category-btn");



    if (btn) {


        const products =
            await getProductsByCategory(
                btn.dataset.category
            );



        renderProducts(products);



    }



});









// Product Details


document.addEventListener("click", async (e) => {


    const card =
        e.target.closest(".product-card");


    if (card) {


        const product =
            await getProductDetails(
                card.dataset.barcode
            );



        renderProductModal(product);



    }


});









// Log Product


document.addEventListener("click", (e) => {


    if (e.target.id === "log-product-btn") {


        const product =
            appState.currentProduct;



        addToFoodLog({

            type: "product",

            name: product.name,

            thumbnail: product.image,

            calories:
                Math.round(product.nutrients.calories || 0),

            protein:
                Math.round(product.nutrients.protein || 0),

            carbs:
                Math.round(product.nutrients.carbs || 0),

            fat:
                Math.round(product.nutrients.fat || 0),


            servings: 1,


            time:
                new Date().toLocaleTimeString([], {
                    hour: "numeric",
                    minute: "2-digit"
                })


        });



        renderFoodLog();



        navigateTo("food-log");



    }



});








// Product Search


const productBtn =
    document.getElementById("search-product-btn");


const productInput =
    document.getElementById("product-search-input");



productBtn?.addEventListener("click", async () => {


    const value =
        productInput.value.trim();



    if (value) {


        renderProducts(
            await searchProducts(value)
        );


    }



});