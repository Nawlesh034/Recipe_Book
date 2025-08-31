import { useMemo, useState } from "react";
import Header from "./components/Header";
import Tips from "./components/Tips";
import Chip from "./components/Chip";
import QuickFilters from "./components/QuickFilters";
import MealCard from "./components/MealCard";
import RecipeModal from "./components/RecipeModal";
import { getMealsFor } from "./utils/api";
import { splitIngredients, intersectById } from "./utils/ingredients";

export default function App() {
  const [searchText, setSearchText] = useState("");
  const [chosenIngredients, setChosenIngredients] = useState([]);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [quickFilter, setQuickFilter] = useState("all");
  const [openMealId, setOpenMealId] = useState(null);
  const shownMeals = useMemo(() => {
    if (quickFilter === "all") return meals;
    const keywordsByFilter = {
      salad: ["salad"],
      soup: ["soup"],
      sandwich: ["sandwich", "burger", "toastie"],
    };
    const keywords = keywordsByFilter[quickFilter] || [];
    return meals.filter((m) =>
      keywords.some((k) => m.strMeal.toLowerCase().includes(k))
    );
  }, [meals, quickFilter]);

  async function handleSearch(e) {
    e?.preventDefault();
    const list = splitIngredients(searchText); // the text will be go to function and perform split by comma
    setChosenIngredients(list);   // save into the chosenIngredients
    setMeals([]);
    setError("");
    if (list.length === 0) return;

    try {
      setLoading(true);
      const perIngredient = await Promise.all(list.map(getMealsFor));
      const results =
        list.length === 1 ? perIngredient[0] : intersectById(perIngredient);
      setMeals(results);
      if (results.length === 0)
        setError(
          "No meals matched all those ingredients. Try fewer or different items."
        );
    } catch (e) {
      setError(e.message || "Something went wrong while searching.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Header />

        <main className="max-w-5xl mx-auto px-4 py-6">
          <form
            onSubmit={handleSearch}
            className="grid gap-3 md:grid-cols-[1fr_auto] items-center"
          >
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Enter ingredients, e.g., chicken, garlic, rice"
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="rounded-2xl px-5 py-3 bg-indigo-600 text-white font-medium hover:bg-indigo-500 active:bg-indigo-700 transition"
            >
              Find Recipes
            </button>
          </form>

          <Tips />

          {chosenIngredients.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {chosenIngredients.map((ing) => (
                <Chip key={ing}>{ing}</Chip>
              ))} 
            </div>
          )}

          <QuickFilters value={quickFilter} onChange={setQuickFilter} />

          <section className="mt-6 min-h-[200px]">
            {loading && (
              <div className="flex items-center gap-3 text-slate-600">
                <span className="animate-spin inline-block size-5 rounded-full border-2 border-slate-300 border-t-transparent" />
                Loading recipes...
              </div>
            )}

            {!loading && error && (
              <div className="p-4 rounded-xl bg-rose-50 text-rose-700 border border-rose-200">
                {error}
              </div>
            )}

            {!loading && !error && shownMeals.length === 0 && (
              <div className="text-slate-500">
                No recipes yet. Try searching for an ingredient 👩‍🍳
              </div>
            )}

            {!loading && !error && shownMeals.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {shownMeals.map((meal) => (
                  <MealCard
                    key={meal.idMeal}
                    meal={meal}
                    onOpen={(id) => setOpenMealId(id)}
                  />
                ))}
              </div>
            )}
          </section>
        </main>

        <RecipeModal mealId={openMealId} onClose={() => setOpenMealId(null)} />

        <footer className="max-w-5xl mx-auto px-4 pb-10 pt-6 text-xs text-slate-500">
          Built for Taylor — modular, readable JS. No sign‑in. No tracking.
        </footer>
      </div>
    </>
  );
}
