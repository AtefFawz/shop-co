import { Star } from "lucide-react";

interface Props {
  rating: number;
}

export default function StarRating({ rating }: Props) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isActive = starIndex <= rating;

        return (
          <Star aria-hidden="true"
            key={starIndex}
            className={`size-5 md:size-6 ${
              isActive
                ? "fill-rating text-rating"
                : "fill-border-strong text-subtle"
            }`}
          />
        );
      })}
    </div>
  );
}
