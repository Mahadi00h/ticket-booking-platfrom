import { NavLink, useNavigate } from 'react-router-dom';
import { HiLogout, HiHome } from 'react-icons/hi';
import { FaBus } from 'react-icons/fa';
import { useAuth } from '../../hooks';
import { getSidebarLinks } from '../../data';
import { Avatar } from '../common';
import { cn } from '../../utils/cn';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, dbUser, logout } = useAuth();
  const navigate = useNavigate();

  const sidebarLinks = getSidebarLinks(dbUser?.role || 'user');

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-full w-64 bg-base-100 border-r border-base-300 transition-transform duration-300',
          'lg:translate-x-0 lg:static lg:z-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-2 p-4 border-b border-base-300">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <FaBus className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-heading text-primary">
              TicketBari
            </span>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-base-300">
            <div className="flex items-center gap-3">
              <Avatar
                src={user?.photoURL || dbUser?.photoURL}
                name={user?.displayName || dbUser?.name}
                size="md"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-base-content truncate">
                  {user?.displayName || dbUser?.name}
                </p>
                <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full capitalize">
                  {dbUser?.role || 'user'}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {sidebarLinks.map((link) => (
                <li key={link.id}>
                  <NavLink
                    to={link.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                        isActive
                          ? 'bg-primary text-white shadow-md'
                          : 'text-base-content/70 hover:text-base-content hover:bg-base-200'
                      )
                    }
                  >
                    <link.icon className="w-5 h-5" />
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Bottom Actions */}
          <div className="p-4 border-t border-base-300 space-y-2">
            <NavLink
              to="/"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-base-content/70 hover:text-base-content hover:bg-base-200 transition-colors"
            >
              <HiHome className="w-5 h-5" />
              Back to Home
            </NavLink>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-error hover:bg-error/10 transition-colors"
            >
              <HiLogout className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;