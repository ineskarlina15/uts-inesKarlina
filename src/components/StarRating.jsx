import { Star } from "lucide-react";

export default function StarRating({
  rating = 0,
  maxStars = 5,
  onChange,
  size = "md",
  interactive = false,
}) {
  const sizeClasses = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-6 h-6",
  };

  const iconSize = sizeClasses[size] || sizeClasses.md;

  return (
    <div className="flex items-center gap-1" role="group" aria-label={`Rating: ${rating} dari ${maxStars}`}>
      {Array.from({ length: maxStars }, (_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= Math.round(rating);

        if (interactive) {
          return (
            <button
              type="button"
              key={starValue}
              onClick={() => onChange && onChange(starValue)}
              aria-label={`Beri rating ${starValue} bintang`}
              className="p-1 rounded hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-rosewood"
            >
              <Star
                className={`${iconSize} transition-colors ${
                  isFilled
                    ? "fill-amber-400 text-amber-400"
                    : "text-stone-300 hover:text-amber-300"
                }`}
              />
            </button>
          );
        }

        return (
          <Star
            key={starValue}
            className={`${iconSize} ${
              isFilled
                ? "fill-amber-400 text-amber-400"
                : "text-stone-300"
            }`}
          />
        );
      })}
    </div>
  );
}
