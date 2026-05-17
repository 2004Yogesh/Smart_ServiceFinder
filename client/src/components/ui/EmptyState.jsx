import { useTheme } from '../../hooks/useTheme';
import { HiInbox } from 'react-icons/hi';

const EmptyState = ({ icon: Icon = HiInbox, title = 'Nothing here yet', message = 'No data to display', action, actionLabel }) => {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 ${theme === 'dark' ? 'bg-slate-800' : 'bg-slate-100'}`}>
        <Icon className={`w-10 h-10 ${theme === 'dark' ? 'text-slate-600' : 'text-slate-400'}`} />
      </div>
      <h3 className={`text-lg font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
      <p className={`text-sm max-w-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>{message}</p>
      {action && (
        <button onClick={action} className="mt-6 px-6 py-2.5 rounded-xl text-sm font-semibold text-white gradient-primary hover:opacity-90 transition-opacity">
          {actionLabel || 'Get Started'}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
