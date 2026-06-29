export const appState = {

    currentPage: "meals",

    currentMeal: null,

    currentProduct: null,

    categories: [],

    areas: [],

    recipes: [],

    products: [],


    foodLog:
        JSON.parse(localStorage.getItem("foodLog")) || []

};




// =======================
// Save Food Log
// =======================

export function saveFoodLog() {

    localStorage.setItem(
        "foodLog",
        JSON.stringify(appState.foodLog)
    );

}





// =======================
// Add Food
// =======================

export function addToFoodLog(item) {

    appState.foodLog.push(item);

    saveFoodLog();

}





// =======================
// Delete Food
// =======================

export function removeFromFoodLog(index) {

    appState.foodLog.splice(index, 1);

    saveFoodLog();

}