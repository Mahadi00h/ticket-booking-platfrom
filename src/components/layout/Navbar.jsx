import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { HiMenu, HiX, HiLogout, HiUser, HiViewGrid } from 'react-icons/hi';
import { FaBus } from 'react-icons/fa';
import { useAuth, useTheme, useOutsideClick } from '../../hooks';
import { navLinks } from '../../data';
import { Avatar, ThemeToggle, Button } from '../common';
import { cn } from '../../utils/cn';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const { user, dbUser, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const profileDropdownRef = useOutsideClick(() => setIsProfileDropdownOpen(false));

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsProfileDropdownOpen(false);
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

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="sticky top-0 z-40 bg-base-100/80 backdrop-blur-md border-b border-base-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <FaBus className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-heading text-primary">
              TicketBari
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              // Skip private links if not authenticated
              if (link.private && !isAuthenticated) return null;
              
              // Handle Dashboard link specially
              if (link.path === '/dashboard') {
                return (
                  <NavLink
                    key={link.id}
                    to={getDashboardPath()}
                    className={({ isActive }) =>
                      cn(
                        'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-base-content/70 hover:text-base-content hover:bg-base-200'
                      )
                    }
                  >
                    {link.name}
                  </NavLink>
                );
              }

              return (
                <NavLink
                  key={link.id}
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-base-content/70 hover:text-base-content hover:bg-base-200'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Auth Buttons / User Menu */}
            {isAuthenticated ? (
              <div className="relative" ref={profileDropdownRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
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

                {/* Profile Dropdown */}
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-base-100 rounded-xl shadow-lg border border-base-300 py-2 animate-slide-down">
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
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-base-content hover:bg-base-200 transition-colors"
                      >
                        <HiUser className="w-4 h-4" />
                        My Profile
                      </Link>
                      <Link
                        to={getDashboardPath()}
                        onClick={() => setIsProfileDropdownOpen(false)}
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
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">
                    Register
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-base-200 transition-colors"
            >
              {isMobileMenuOpen ? (
                <HiX className="w-6 h-6" />
              ) : (
                <HiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-base-300 bg-base-100 animate-slide-down">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => {
              if (link.private && !isAuthenticated) return null;

              const path = link.path === '/dashboard' ? getDashboardPath() : link.path;

              return (
                <NavLink
                  key={link.id}
                  to={path}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-base-content/70 hover:text-base-content hover:bg-base-200'
                    )
                  }
                >
                  <link.icon className="w-5 h-5" />
                  {link.name}
                </NavLink>
              );
            })}

            {/* Mobile Auth Buttons */}
            {!isAuthenticated && (
              <div className="pt-4 border-t border-base-300 space-y-2">
                <Link to="/login" onClick={closeMobileMenu}>
                  <Button variant="outline" fullWidth>
                    Login
                  </Button>
                </Link>
                <Link to="/register" onClick={closeMobileMenu}>
                  <Button variant="primary" fullWidth>
                    Register
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;