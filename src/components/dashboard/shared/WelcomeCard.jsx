import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import { useAuth } from '../../../hooks';
import { Card, Button, Avatar } from '../../common';
import { formatUserRole } from '../../../utils/formatters';

const WelcomeCard = ({ quickStats = [] }) => {
  const { user, dbUser } = useAuth();
  const roleInfo = formatUserRole(dbUser?.role);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getDashboardPath = () => {
    switch (dbUser?.role) {
      case 'admin':
        return '/dashboard/admin/profile';
      case 'vendor':
        return '/dashboard/vendor/profile';
      default:
        return '/dashboard/user/profile';
    }
  };

  return (
    <Card className="bg-gradient-to-r from-primary to-primary/80 text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Left Content */}
          <div className="flex items-center gap-4">
            <Avatar
              src={user?.photoURL || dbUser?.photoURL}
              name={user?.displayName || dbUser?.name}
              size="xl"
              className="ring-4 ring-white/20"
            />
            <div>
              <p className="text-white/80 text-sm">{getGreeting()},</p>
              <h2 className="text-xl md:text-2xl font-bold">
                {user?.displayName || dbUser?.name}
              </h2>
              <span className="inline-block mt-1 px-2 py-0.5 bg-white/20 rounded-full text-xs font-medium">
                {roleInfo.label}
              </span>
            </div>
          </div>

          {/* Right Content - Quick Stats */}
          {quickStats.length > 0 && (
            <div className="flex gap-6">
              {quickStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action */}
        <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between">
          <p className="text-sm text-white/70">
            Welcome to your dashboard. Manage your account and activities here.
          </p>
          <Link to={getDashboardPath()}>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              rightIcon={<HiArrowRight className="w-4 h-4" />}
            >
              View Profile
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default WelcomeCard;