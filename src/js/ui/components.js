import { appState, saveFoodLog } from "../state/appState.js";



// =======================
// Categories
// =======================

export function renderCategories(data) {


    const container =
        document.getElementById("categories-grid");


    let cartona = "";


    data.forEach(category => {


        cartona += `

        <div
        class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
        data-category="${category.name}">


            <div class="flex items-center gap-2.5">


                <div class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center">

                    <img
                    src="${category.thumbnail}"
                    class="w-9 h-9 rounded-lg object-cover">

                </div>


                <h3 class="text-sm font-bold text-gray-900">

                ${category.name}

                </h3>


            </div>


        </div>

        `;


    });


    container.innerHTML = cartona;


}









// =======================
// Areas
// =======================


export function renderAreas(data) {


    const container =
        document.getElementById("allAreas");


    let cartona = "";


    data.forEach(area => {


        cartona += `

        <button
        class="area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full"
        data-area="${area.name}">

        ${area.name}

        </button>

        `;


    });



    container.innerHTML = cartona;



}









// =======================
// Recipes
// =======================


export function renderRecipes(data) {


    const container =
        document.getElementById("recipes-grid");



    if (!data || data.length === 0) {


        container.innerHTML = `

        <p class="text-center col-span-4 text-gray-500 text-lg">

        No recipes found. Try a different search term.

        </p>

        `;


        updateRecipesCount(0);

        return;


    }




    let cartona = "";



    data.forEach(meal => {


        cartona += `

<div
class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
data-id="${meal.id}">


<div class="relative h-48 overflow-hidden">


<img
class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"

src="${meal.thumbnail}"

alt="${meal.name}">


<div class="absolute bottom-3 left-3 flex gap-2">


<span class="px-2 py-1 bg-white/90 text-xs rounded-full">

${meal.category}

</span>


<span class="px-2 py-1 bg-emerald-500 text-xs text-white rounded-full">

${meal.area}

</span>


</div>


</div>



<div class="p-4">


<h3 class="text-base font-bold text-gray-900 mb-1">

${meal.name}

</h3>



<p class="text-xs text-gray-600 mb-3 line-clamp-2">

${meal.instructions}

</p>



<div class="flex justify-between text-xs">


<span class="font-semibold">

${meal.category}

</span>


<span>

${meal.area}

</span>


</div>


</div>


</div>


`;



    });



    container.innerHTML = cartona;


    updateRecipesCount(data.length);



}








export function updateRecipesCount(count) {


    const el =
        document.getElementById("recipes-count");


    if (el) {

        el.textContent = `Showing ${count} recipes`;

    }


}









// =======================
// Meal Details
// =======================


export function renderMealDetails(meal) {


    appState.currentMeal = meal;



    document.querySelector("#meal-details h1")
        .textContent = meal.name;



    document.querySelector("#meal-details img")
        .src = meal.thumbnail;



    document.querySelector("#meal-details img")
        .alt = meal.name;



    document.querySelector("#meal-details .bg-emerald-500")
        .textContent = meal.category;



    document.querySelector("#meal-details .bg-blue-500")
        .textContent = meal.area;



    const tags =
        document.querySelector("#meal-details .bg-purple-500");



    if (meal.tags && meal.tags.length) {


        tags.textContent =
            meal.tags.join(", ");


        tags.classList.remove("hidden");


    } else {


        tags.classList.add("hidden");


    }




    renderIngredients(meal);

    renderInstructions(meal);



    if (meal.youtube) {


        const videoId =
            meal.youtube.split("v=")[1];


        document.querySelector("#meal-details iframe")
            .src =
            `https://www.youtube.com/embed/${videoId}`;


    }



}


// =======================
// Ingredients
// =======================


export function renderIngredients(meal) {


    const container =
        document.getElementById("ingredients");


    let cartona = "";



    meal.ingredients.forEach(item => {


        cartona += `

<div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">


<input
type="checkbox"
class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300">


<span class="text-gray-700">


<span class="font-medium text-gray-900">

${item.measure}

</span>


${item.ingredient}


</span>


</div>


`;


    });



    container.innerHTML = cartona;


}








// =======================
// Instructions
// =======================


export function renderInstructions(meal) {


    const container =
        document.getElementById("instructions");


    let cartona = "";



    meal.instructions.forEach((step, index) => {


        cartona += `

<div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">


<div
class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">

${index + 1}

</div>



<p class="text-gray-700 leading-relaxed pt-2">

${step}

</p>


</div>


`;


    });



    container.innerHTML = cartona;


}











// =======================
// Nutrition
// =======================


export function renderNutrition(nutrition) {



    const container =
        document.getElementById("nutrition-facts-container");



    container.innerHTML = `


<p class="text-sm text-gray-500 mb-4">
Per serving
</p>


<div class="text-center py-4 mb-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">


<p class="text-sm text-gray-600">
Calories per serving
</p>


<p class="text-4xl font-bold text-emerald-600">

${nutrition.perServing.calories}

</p>



<p class="text-xs text-gray-500">

Total: ${nutrition.totals.calories} cal

</p>



</div>





<div class="space-y-4">


<div class="flex justify-between">

<span>
Protein
</span>

<b>
${nutrition.perServing.protein}g
</b>


</div>



<div class="flex justify-between">

<span>
Carbs
</span>

<b>
${nutrition.perServing.carbs}g
</b>


</div>



<div class="flex justify-between">

<span>
Fat
</span>

<b>
${nutrition.perServing.fat}g
</b>


</div>



<div class="flex justify-between">

<span>
Fiber
</span>

<b>
${nutrition.perServing.fiber}g
</b>


</div>



<div class="flex justify-between">

<span>
Sugar
</span>

<b>
${nutrition.perServing.sugar}g
</b>


</div>


</div>


`;



}











// =======================
// Food Log
// =======================


export function renderFoodLog() {



    const container =
        document.getElementById("logged-items-list");


    if (!container) return;



    container.innerHTML = "";



    appState.foodLog.forEach((meal, index) => {


        container.innerHTML += `


<div
class="bg-white rounded-2xl border border-gray-200 p-4 flex items-center justify-between hover:shadow-md transition">


<div class="flex items-center gap-4">


<img
src="${meal.thumbnail}"
class="w-16 h-16 rounded-xl object-cover">



<div>


<h3 class="text-xl font-bold text-gray-900">

${meal.name}

</h3>



<div class="text-gray-500 text-sm">

${meal.servings} serving

</div>



<p class="text-gray-400 text-sm">

${meal.time}

</p>



</div>


</div>




<div class="flex items-center gap-5">


<div class="text-right">


<h2 class="text-4xl font-bold text-emerald-600">

${meal.calories}

</h2>


<p class="text-gray-500">

kcal

</p>


</div>




<button

class="delete-meal text-gray-400 hover:text-red-500"

data-index="${index}">


<i class="fa-solid fa-trash">

</i>


</button>



</div>



</div>


`;



    });



    updateNutritionProgress();



}





function updateNutritionProgress() {


    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;



    appState.foodLog.forEach(item => {


        calories += Number(item.calories) || 0;

        protein += Number(item.protein) || 0;

        carbs += Number(item.carbs) || 0;

        fat += Number(item.fat) || 0;


    });



    const goals = {

        calories: 2000,

        protein: 50,

        carbs: 250,

        fat: 65

    };



    document.getElementById("calories-text").textContent =
        `${Math.round(calories)} / ${goals.calories} kcal`;



    document.getElementById("protein-text").textContent =
        `${Math.round(protein)} / ${goals.protein} g`;



    document.getElementById("carbs-text").textContent =
        `${Math.round(carbs)} / ${goals.carbs} g`;



    document.getElementById("fat-text").textContent =
        `${Math.round(fat)} / ${goals.fat} g`;



    document.getElementById("calories-bar").style.width =
        `${Math.min(calories / goals.calories * 100, 100)}%`;



    document.getElementById("protein-bar").style.width =
        `${Math.min(protein / goals.protein * 100, 100)}%`;



    document.getElementById("carbs-bar").style.width =
        `${Math.min(carbs / goals.carbs * 100, 100)}%`;



    document.getElementById("fat-bar").style.width =
        `${Math.min(fat / goals.fat * 100, 100)}%`;



}


// =======================
// Product Categories
// =======================


export function renderProductCategories(data) {


    const container =
        document.getElementById("product-categories");


    let cartona = "";



    data.forEach(category => {


        cartona += `

<button
class="product-category-btn px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium whitespace-nowrap hover:bg-emerald-200 transition-all"
data-category="${category.id}">


${category.id}


</button>


`;


    });



    container.innerHTML = cartona;


}











// =======================
// Products
// =======================


export function renderProducts(data) {



    const container =
        document.getElementById("products-grid");



    let cartona = "";



    data.forEach(product => {


        cartona += `


<div

class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"

data-barcode="${product.barcode}">


<div class="relative h-40 bg-gray-100 flex items-center justify-center">


<img

src="${product.image}"

class="w-full h-full object-contain">


<div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">

Nutri-Score ${product.nutritionGrade}

</div>


<div class="absolute top-2 right-2 bg-lime-500 text-white w-6 h-6 rounded-full flex items-center justify-center">

${product.novaGroup}

</div>


</div>




<div class="p-4">


<p class="text-xs text-emerald-600 font-semibold">

${product.brand}

</p>



<h3 class="font-bold text-gray-900 mb-2">

${product.name}

</h3>



<p class="text-xs text-gray-500">

🔥 ${product.nutrients.calories} kcal/100g

</p>




<div class="grid grid-cols-4 gap-1 mt-3 text-center">


<div class="bg-emerald-50 rounded p-1">

<b>
${product.nutrients.protein}g
</b>

<p class="text-xs">
Protein
</p>

</div>


<div class="bg-blue-50 rounded p-1">

<b>
${product.nutrients.carbs}g
</b>

<p class="text-xs">
Carbs
</p>

</div>



<div class="bg-purple-50 rounded p-1">

<b>
${product.nutrients.fat}g
</b>

<p class="text-xs">
Fat
</p>

</div>



<div class="bg-orange-50 rounded p-1">

<b>
${product.nutrients.sugar}g
</b>

<p class="text-xs">
Sugar
</p>

</div>



</div>



</div>


</div>


`;



    });



    container.innerHTML = cartona;



}












// =======================
// Product Modal
// =======================


export function renderProductModal(product) {



    const modal =
        document.getElementById("product-modal");


    const content =
        document.getElementById("product-modal-content");



    content.innerHTML = `


<div class="flex gap-6 mb-6">


<img
src="${product.image}"
class="w-36 h-36 object-contain rounded-xl">



<div>


<p class="text-emerald-600 font-semibold">

${product.brand}

</p>



<h1 class="text-4xl font-bold">

${product.name}

</h1>



<p class="text-gray-500">

${product.quantity}

</p>


<div class="flex gap-3 mt-5">


<div class="bg-red-100 px-4 py-2 rounded-xl">

<b>
Nutri Score
</b>

${product.nutritionGrade}


</div>



<div class="bg-orange-100 px-4 py-2 rounded-xl">

<b>
NOVA
</b>

${product.novaGroup}


</div>



</div>


</div>


</div>




<div class="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">


<h2 class="font-bold text-2xl mb-5">

Nutrition Facts

</h2>



<div class="grid grid-cols-4 gap-5 text-center">


<div>

<b>

${Math.round(product.nutrients.calories || 0)}

</b>

<p>
Calories
</p>

</div>



<div>

<b>

${Math.round(product.nutrients.protein || 0)}g

</b>

<p>
Protein
</p>


</div>




<div>

<b>

${Math.round(product.nutrients.carbs || 0)}g

</b>

<p>
Carbs
</p>


</div>



<div>

<b>

${Math.round(product.nutrients.fat || 0)}g

</b>

<p>
Fat
</p>


</div>



</div>



</div>





<div class="mt-6 bg-gray-50 p-6 rounded-xl">


<h2 class="font-bold mb-3">

Ingredients

</h2>


<p>

${product.ingredients || "No ingredients"}

</p>


</div>





<div class="mt-6 bg-red-50 border border-red-200 p-6 rounded-xl">


<h2 class="font-bold text-red-600">

Allergens

</h2>


<p>

${product.allergens || "None"}

</p>


</div>




<div class="mt-8 flex gap-4">


<button

id="log-product-btn"

class="flex-1 bg-emerald-600 text-white py-4 rounded-xl">

+ Log This Food

</button>



<button

id="close-modal-btn"

class="flex-1 bg-gray-100 py-4 rounded-xl">

Close

</button>


</div>



`;



    modal.classList.remove("hidden");

    modal.classList.add("flex");



}











// =======================
// Header
// =======================


export function updateHeader(page) {


    const title =
        document.getElementById("page-title");


    const desc =
        document.getElementById("page-description");



    const pages = {


        meals: [

            "Meals & Recipes",

            "Discover delicious and nutritious recipes tailored for you"

        ],



        products: [

            "Product Scanner",

            "Search products and view nutrition information"

        ],



        "food-log": [

            "Food Log",

            "Track your daily meals and nutrition"

        ],



        "meal-details": [

            "Meal Details",

            "View recipe ingredients, instructions and nutrition facts"

        ]


    };



    title.textContent = pages[page][0];

    desc.textContent = pages[page][1];


}









// =======================
// Navigation
// =======================


export function navigateTo(page) {


    updateHeader(page);



    const sections = [

        "search-filters-section",

        "meal-categories-section",

        "all-recipes-section",

        "meal-details",

        "products-section",

        "foodlog-section"

    ];



    sections.forEach(id => {


        const el = document.getElementById(id);


        if (el)

            el.style.display = "none";


    });





    if (page === "meals") {


        document.getElementById("search-filters-section").style.display = "";

        document.getElementById("meal-categories-section").style.display = "";

        document.getElementById("all-recipes-section").style.display = "";


    }



    if (page === "meal-details") {


        document.getElementById("meal-details").style.display = "";


    }



    if (page === "products") {


        document.getElementById("products-section").style.display = "";


    }



    if (page === "food-log") {


        document.getElementById("foodlog-section").style.display = "";


    }



    appState.currentPage = page;


}