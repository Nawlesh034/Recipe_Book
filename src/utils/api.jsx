const API = "https://www.themealdb.com/api/json/v1/1";


export async function getMealsFor(ingredient) {
const res = await fetch(`${API}/filter.php?i=${encodeURIComponent(ingredient)}`);
if (!res.ok) throw new Error("Network error while fetching meals"); //checking here
const json = await res.json();  // response
return json?.meals || [];  //optional-chaining
}


export async function getMealDetails(id) {
const res = await fetch(`${API}/lookup.php?i=${id}`);  // it take the searched recipe
if (!res.ok) throw new Error("Network error while fetching details");
const json = await res.json();
return json?.meals?.[0] || null;
}