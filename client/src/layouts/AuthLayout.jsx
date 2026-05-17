import { Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

const AuthLayout = () => {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${
      theme === 'dark' ? 'gradient-hero' : 'bg-gradient-to-br from-indigo-50 via-white to-purple-50'
    }`}>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
