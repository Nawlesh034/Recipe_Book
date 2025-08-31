export default function MealCard({ meal, onOpen }) {
  return (
    <article className="group rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-md transition">
      <button
        onClick={() => onOpen(meal.idMeal)}
        className="text-left w-full"
        aria-label={`Open ${meal.strMeal}`}
      >
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-full object-cover group-hover:scale-105 transition"
            loading="lazy"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold leading-snug line-clamp-2 min-h-[2.5rem]">
            {meal.strMeal}
          </h3>
          <div className="mt-2 text-xs text-slate-500">
            Click to see ingredients & steps
          </div>
        </div>
      </button>
    </article>
  );
}
