import { HiSun, HiMoon } from 'react-icons/hi';
import { useTheme } from '../../hooks';
import { cn } from '../../utils/cn';

const ThemeToggle = ({ className }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        'p-2 rounded-lg hover:bg-base-200 transition-colors',
        className
      )}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <HiMoon className="w-5 h-5 text-base-content" />
      ) : (
        <HiSun className="w-5 h-5 text-base-content" />
      )}
    </button>
  );
};

export default ThemeToggle;