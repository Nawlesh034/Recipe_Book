import { useEffect, useState } from "react";
import { getMealDetails } from "../utils/api";

export default function RecipeModal({ mealId, onClose }) {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!mealId) return;
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getMealDetails(mealId);
        if (!cancelled) setMeal(data);
      } catch (e) {
        if (!cancelled) setError(e.message || "Failed to load recipe");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [mealId]);

  if (!mealId) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-20 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
        onClick={onClose}
      >
        <div
          className="w-full sm:max-w-3xl sm:rounded-2xl bg-white max-h-[90vh] overflow-y-auto border border-slate-200"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold">
              {meal?.strMeal || "Recipe"}
            </h2>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-slate-100"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          {loading && (
            <div className="p-6 text-slate-600 flex items-center gap-3">
              <span className="animate-spin inline-block size-5 rounded-full border-2 border-slate-300 border-t-transparent" />
              Loading recipe details...
            </div>
          )}

          {!loading && error && (
            <div className="m-4 p-4 rounded-xl bg-rose-50 text-rose-700 border border-rose-200">
              {error}
            </div>
          )}

          {!loading && meal && (
            <div className="p-4 sm:p-6 grid gap-4">
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full rounded-xl"
              />
              <div className="text-sm text-slate-600">
                {meal.strArea ? `${meal.strArea} • ` : ""}
                {meal.strCategory || ""}
              </div>

              <section>
                <h3 className="font-semibold text-lg mb-2">Ingredients</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  {Array.from({ length: 20 }).map((_, i) => {
                    const ing = meal[`strIngredient${i + 1}`];
                    const qty = meal[`strMeasure${i + 1}`];
                    if (!ing || !ing.trim()) return null;
                    return (
                      <li
                        key={i}
                        className="flex justify-between gap-3 border-b border-dashed py-1"
                      >
                        <span>{ing}</span>
                        <span className="text-slate-500">{qty}</span>
                      </li>
                    );
                  })}
                </ul>
              </section>
              <section>
                <h3 className="font-semibold text-lg mb-2">Instructions</h3>
                <p className="whitespace-pre-line leading-relaxed text-slate-700">
                  {meal.strInstructions}
                </p>
              </section>

              <div className="flex flex-wrap gap-2">
                {meal.strSource && (
                  <a
                    href={meal.strSource}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-sm"
                  >
                    Source
                  </a>
                )}
                {meal.strYoutube && (
                  <a
                    href={meal.strYoutube}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 rounded-xl border border-rose-300 hover:bg-rose-50 text-sm"
                  >
                    YouTube
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
