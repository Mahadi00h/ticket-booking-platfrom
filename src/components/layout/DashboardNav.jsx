import { HiMenu, HiBell, HiSearch } from 'react-icons/hi';
import { useAuth, useOutsideClick } from '../../hooks';
import { Avatar, ThemeToggle } from '../common';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiLogout, HiUser, HiHome } from 'react-icons/hi';

const DashboardNav = ({ onMenuClick }) => {
  const { user, dbUser, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const dropdownRef = useOutsideClick(() => setIsDropdownOpen(false));

  const handleLogout = async () => {
    await logout();
    navigate('/');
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
    <header className="sticky top-0 z-30 bg-base-100 border-b border-base-300">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-base-200 transition-colors lg:hidden"
          >
            <HiMenu className="w-6 h-6" />
          </button>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/50" />
              <input
                type="text"
                placeholder="Search..."
                className="w-64 pl-10 pr-4 py-2 bg-base-200 border-none rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-base-200 transition-colors">
            <HiBell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 p-1 rounded-lg hover:bg-base-200 transition-colors"
            >
              <Avatar
                src={user?.photoURL || dbUser?.photoURL}
                name={user?.displayName || dbUser?.name}
                size="sm"
              />
              <div className="hidden lg:block text-left">
                <p className="text-sm font-medium text-base-content truncate max-w-[120px]">
                  {user?.displayName || dbUser?.name}
                </p>
                <p className="text-xs text-base-content/60 capitalize">
                  {dbUser?.role || 'user'}
                </p>
              </div>
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-base-100 rounded-xl shadow-lg border border-base-300 py-1 animate-slide-down">
                <Link
                  to={`${getDashboardPath()}/profile`}
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-base-content hover:bg-base-200 transition-colors"
                >
                  <HiUser className="w-4 h-4" />
                  Profile
                </Link>
                <Link
                  to="/"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-base-content hover:bg-base-200 transition-colors"
                >
                  <HiHome className="w-4 h-4" />
                  Home
                </Link>
                <div className="border-t border-base-300 my-1" />
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full px-4 py-2 text-sm text-error hover:bg-error/10 transition-colors"
                >
                  <HiLogout className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardNav;