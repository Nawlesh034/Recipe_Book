// Turn a comma-separated string into a clean array of ingredients
export function splitIngredients(text) {
  if (!text) return [];
  return text
    .split(",")             // break at commas
    .map(item => item.trim()) // remove extra spaces
    .filter(item => item);    // remove empty strings
}

// Find meals that appear in ALL ingredient lists
export function intersectById(lists) {
  if (!lists.length) return [];

  // Take the IDs from the first list
  const firstList = lists[0].map(meal => meal.idMeal);

  // Keep only IDs that are present in every list
  const commonIds = firstList.filter(id =>
    lists.every(list => list.some(meal => meal.idMeal === id))
  );

  // Build lookup table for quick access
const mealMap = {};

for (let list of lists) {
  for (let meal of list) {
    mealMap[meal.idMeal] = meal;
  }
}

  // Return the actual meal objects in the common set
  return commonIds.map(id => mealMap[id]);
}
