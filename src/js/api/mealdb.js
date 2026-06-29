const BASE_URL = "https://nutriplan-api.vercel.app/api";


// =======================
// Meals Categories
// =======================

export async function getCategories() {

    try {

        const response = await fetch(
            `${BASE_URL}/meals/categories`
        );

        const data = await response.json();

        return data.results || [];

    } catch (error) {

        console.error(error);

        return [];

    }

}




// =======================
// Areas
// =======================

export async function getAreas() {

    try {

        const response = await fetch(
            `${BASE_URL}/meals/areas`
        );


        const data = await response.json();


        return data.results || [];


    } catch (error) {

        console.error(error);

        return [];

    }

}





// =======================
// All Recipes
// =======================

export async function getRecipes() {


    try {


        const response = await fetch(

            `${BASE_URL}/meals/search?q=chicken&page=1&limit=25`

        );


        const data = await response.json();


        return data.results || [];



    } catch (error) {


        console.error(error);

        return [];

    }


}







// =======================
// Filter Category
// =======================

export async function getRecipesByCategory(category) {


    try {


        const response = await fetch(

            `${BASE_URL}/meals/filter?category=${category}&page=1&limit=25`

        );


        const data = await response.json();


        return data.results || [];



    } catch (error) {


        console.error(error);

        return [];

    }


}







// =======================
// Filter Area
// =======================

export async function getRecipesByArea(area) {


    try {


        const response = await fetch(

            `${BASE_URL}/meals/filter?area=${area}&page=1&limit=25`

        );


        const data = await response.json();


        return data.results || [];



    } catch (error) {


        console.error(error);

        return [];

    }


}









// =======================
// Search Meals
// =======================

export async function searchRecipes(query) {


    try {


        const response = await fetch(

            `${BASE_URL}/meals/search?q=${query}&page=1&limit=25`

        );


        const data = await response.json();


        return data.results || [];



    } catch (error) {


        console.error(error);

        return [];

    }


}









// =======================
// Meal Details
// =======================

export async function getMealDetails(id) {


    try {


        const response = await fetch(

            `${BASE_URL}/meals/${id}`

        );


        const data = await response.json();


        return data.result;



    } catch (error) {


        console.error(error);

        return null;


    }


}









// =======================
// Nutrition Analyze
// =======================

export async function analyzeNutrition(meal) {


    try {


        const response = await fetch(

            `${BASE_URL}/nutrition/analyze`,

            {

                method: "POST",


                headers: {

                    "Content-Type": "application/json",

                    "x-api-key":
                        "QaP0W6wwgYs78Oq5c5SQshYIo1VtIg9LSinoTVUh"

                },


                body: JSON.stringify({

                    recipeName: meal.name,


                    ingredients:
                        meal.ingredients.map(item =>

                            `${item.measure} ${item.ingredient}`

                        )


                })


            }

        );



        const data = await response.json();



        return data.data;



    } catch (error) {


        console.error(error);

        return null;


    }


}











// =================================================
// Products
// =================================================



export async function getProductCategories() {


    try {


        const response = await fetch(

            `${BASE_URL}/products/categories`

        );


        const data = await response.json();


        return data.results || [];



    } catch (error) {


        console.error(error);

        return [];

    }

}







export async function getProductsByCategory(category) {


    try {


        const response = await fetch(

            `${BASE_URL}/products/category/${category}`

        );



        const data = await response.json();


        return data.results || [];



    } catch (error) {


        console.error(error);

        return [];


    }


}









export async function getProductDetails(barcode) {


    try {


        const response = await fetch(

            `${BASE_URL}/products/barcode/${barcode}`

        );



        if (!response.ok) {

            throw new Error("Product not found");

        }



        const data = await response.json();



        return data.result;



    } catch (error) {


        console.error(error);


        return null;


    }


}










export async function searchProducts(query) {


    try {


        const response = await fetch(

            `${BASE_URL}/products/search?q=${query}&page=1&limit=24`

        );



        const data = await response.json();



        return data.results || [];



    } catch (error) {


        console.error(error);


        return [];


    }


}