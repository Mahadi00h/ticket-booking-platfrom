import { NavLink } from 'react-router-dom';
import { HiX } from 'react-icons/hi';
import { FaBus } from 'react-icons/fa';
import { useAuth } from '../../hooks';
import { navLinks } from '../../data';
import { Button } from '../common';
import { cn } from '../../utils/cn';

const MobileMenu = ({ isOpen, onClose }) => {
  const { isAuthenticated, dbUser } = useAuth();

  const getDashboardPath = () => {
    if (!dbUser) return '/dashboard/user';
    switch (dbUser.role) {
      case 'admin':
        return '/dashboard/admin';
      case 'vendor':
        return '/dashboard/vendor';
      default:
        return '/dashboard/user';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />

      {/* Menu Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-base-100 shadow-xl animate-slide-down">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-base-300">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <FaBus className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold font-heading text-primary">
                TicketBari
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-base-200 transition-colors"
            >
              <HiX className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {navLinks.map((link) => {
                if (link.private && !isAuthenticated) return null;

                const path = link.path === '/dashboard' ? getDashboardPath() : link.path;

                return (
                  <li key={link.id}>
                    <NavLink
                      to={path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors',
                          isActive
                            ? 'bg-primary text-white'
                            : 'text-base-content hover:bg-base-200'
                        )
                      }
                    >
                      <link.icon className="w-5 h-5" />
                      {link.name}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Auth Buttons */}
          {!isAuthenticated && (
            <div className="p-4 border-t border-base-300 space-y-2">
              <NavLink to="/login" onClick={onClose}>
                <Button variant="outline" fullWidth>
                  Login
                </Button>
              </NavLink>
              <NavLink to="/register" onClick={onClose}>
                <Button variant="primary" fullWidth>
                  Register
                </Button>
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;