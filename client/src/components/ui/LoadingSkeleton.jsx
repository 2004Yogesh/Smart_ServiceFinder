import { useTheme } from '../../hooks/useTheme';

const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
  const { theme } = useTheme();
  const bg = theme === 'dark' ? 'bg-slate-800' : 'bg-white';

  const CardSkeleton = () => (
    <div className={`${bg} rounded-2xl p-4 shadow-sm`}>
      <div className="skeleton h-40 rounded-xl mb-4" />
      <div className="skeleton h-4 rounded w-3/4 mb-2" />
      <div className="skeleton h-3 rounded w-1/2 mb-4" />
      <div className="flex gap-2 mb-3">
        <div className="skeleton h-6 w-16 rounded-full" />
        <div className="skeleton h-6 w-16 rounded-full" />
      </div>
      <div className="flex justify-between items-center">
        <div className="skeleton h-5 w-20 rounded" />
        <div className="skeleton h-8 w-24 rounded-lg" />
      </div>
    </div>
  );

  const ListSkeleton = () => (
    <div className={`${bg} rounded-xl p-4 flex items-center gap-4`}>
      <div className="skeleton w-12 h-12 rounded-full shrink-0" />
      <div className="flex-1">
        <div className="skeleton h-4 rounded w-1/3 mb-2" />
        <div className="skeleton h-3 rounded w-2/3" />
      </div>
      <div className="skeleton h-8 w-20 rounded-lg" />
    </div>
  );

  const ProfileSkeleton = () => (
    <div className={`${bg} rounded-2xl p-6`}>
      <div className="flex items-center gap-4 mb-6">
        <div className="skeleton w-20 h-20 rounded-full" />
        <div>
          <div className="skeleton h-5 w-32 rounded mb-2" />
          <div className="skeleton h-3 w-24 rounded" />
        </div>
      </div>
      <div className="space-y-3">
        <div className="skeleton h-4 rounded w-full" />
        <div className="skeleton h-4 rounded w-5/6" />
        <div className="skeleton h-4 rounded w-4/6" />
      </div>
    </div>
  );

  const items = Array.from({ length: count });

  return (
    <div className={type === 'card' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-3'}>
      {items.map((_, i) => (
        <div key={i}>
          {type === 'card' && <CardSkeleton />}
          {type === 'list' && <ListSkeleton />}
          {type === 'profile' && <ProfileSkeleton />}
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
