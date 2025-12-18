import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiUser, HiViewGrid, HiLogout } from 'react-icons/hi';
import { useAuth, useOutsideClick } from '../../hooks';
import { Avatar } from '../common';

const UserDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, dbUser, logout } = useAuth();
  const navigate = useNavigate();

  const dropdownRef = useOutsideClick(() => setIsOpen(false));

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsOpen(false);
  };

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

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 rounded-lg hover:bg-base-200 transition-colors"
      >
        <Avatar
          src={user?.photoURL || dbUser?.photoURL}
          name={user?.displayName || dbUser?.name}
          size="sm"
        />
        <span className="hidden lg:block text-sm font-medium text-base-content max-w-[120px] truncate">
          {user?.displayName || dbUser?.name}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-base-100 rounded-xl shadow-lg border border-base-300 py-2 animate-slide-down z-50">
          {/* User Info */}
          <div className="px-4 py-2 border-b border-base-300">
            <p className="text-sm font-medium text-base-content truncate">
              {user?.displayName || dbUser?.name}
            </p>
            <p className="text-xs text-base-content/60 truncate">
              {user?.email}
            </p>
            <span className="inline-block mt-1 px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full capitalize">
              {dbUser?.role || 'user'}
            </span>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            <Link
              to={`${getDashboardPath()}/profile`}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-base-content hover:bg-base-200 transition-colors"
            >
              <HiUser className="w-4 h-4" />
              My Profile
            </Link>
            <Link
              to={getDashboardPath()}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-base-content hover:bg-base-200 transition-colors"
            >
              <HiViewGrid className="w-4 h-4" />
              Dashboard
            </Link>
          </div>

          {/* Logout */}
          <div className="border-t border-base-300 pt-1">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-4 py-2 text-sm text-error hover:bg-error/10 transition-colors"
            >
              <HiLogout className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDropdown;