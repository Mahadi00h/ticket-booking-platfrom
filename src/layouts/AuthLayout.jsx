import { Outlet, Link } from 'react-router-dom';
import { FaBus } from 'react-icons/fa';
import { ThemeToggle } from '../components/common';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-base-200 flex">
      {/* Left Side - Branding (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-primary/80 text-white p-12 flex-col justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <FaBus className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold font-heading">TicketBari</span>
        </Link>

        {/* Hero Content */}
        <div className="space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold font-heading leading-tight">
            Your Journey <br />
            Starts Here
          </h1>
          <p className="text-lg text-white/80 max-w-md">
            Book bus, train, launch & flight tickets easily. Experience hassle-free travel booking with TicketBari.
          </p>

          {/* Features */}
          <div className="space-y-4 pt-6">
            {[
              'Secure & Fast Booking',
              'Multiple Transport Options',
              'Best Price Guarantee',
              '24/7 Customer Support',
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-white/90">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-sm text-white/60">
          © {new Date().getFullYear()} TicketBari. All rights reserved.
        </p>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 lg:p-6">
          {/* Mobile Logo */}
          <Link to="/" className="flex items-center gap-2 lg:hidden">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <FaBus className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-heading text-primary">
              TicketBari
            </span>
          </Link>
          <div className="lg:w-full lg:flex lg:justify-end">
            <ThemeToggle />
          </div>
        </div>

        {/* Form Container */}
        <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;