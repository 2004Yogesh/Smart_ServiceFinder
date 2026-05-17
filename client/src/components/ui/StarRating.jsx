import { HiStar } from 'react-icons/hi';

const StarRating = ({ rating = 0, size = 'md', showValue = true, interactive = false, onChange }) => {
  const sizes = { sm: 'w-3.5 h-3.5', md: 'w-5 h-5', lg: 'w-6 h-6' };
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => interactive && onChange?.(star)}
          className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
        >
          <HiStar
            className={`${sizes[size]} ${
              star <= Math.round(rating) ? 'text-amber-400' : 'text-slate-300'
            }`}
          />
        </button>
      ))}
      {showValue && (
        <span className="ml-1 text-sm font-semibold text-amber-500">{rating.toFixed(1)}</span>
      )}
    </div>
  );
};

export default StarRating;
