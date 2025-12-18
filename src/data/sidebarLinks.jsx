import {
  HiUser,
  HiTicket,
  HiCreditCard,
  HiPlusCircle,
  HiCollection,
  HiClipboardList,
  HiChartBar,
  HiUsers,
  HiSpeakerphone,
  HiCog,
  HiHome,
} from 'react-icons/hi';

// User sidebar links
export const userSidebarLinks = [
  {
    id: 1,
    name: 'Overview',
    path: '/dashboard/user',
    icon: HiHome,
  },
  {
    id: 2,
    name: 'Profile',
    path: '/dashboard/user/profile',
    icon: HiUser,
  },
  {
    id: 3,
    name: 'My Booked Tickets',
    path: '/dashboard/user/bookings',
    icon: HiTicket,
  },
  {
    id: 4,
    name: 'Transaction History',
    path: '/dashboard/user/transactions',
    icon: HiCreditCard,
  },
];

// Vendor sidebar links
export const vendorSidebarLinks = [
  {
    id: 1,
    name: 'Overview',
    path: '/dashboard/vendor',
    icon: HiHome,
  },
  {
    id: 2,
    name: 'Profile',
    path: '/dashboard/vendor/profile',
    icon: HiUser,
  },
  {
    id: 3,
    name: 'Add Ticket',
    path: '/dashboard/vendor/add-ticket',
    icon: HiPlusCircle,
  },
  {
    id: 4,
    name: 'My Added Tickets',
    path: '/dashboard/vendor/my-tickets',
    icon: HiCollection,
  },
  {
    id: 5,
    name: 'Requested Bookings',
    path: '/dashboard/vendor/requests',
    icon: HiClipboardList,
  },
  {
    id: 6,
    name: 'Revenue Overview',
    path: '/dashboard/vendor/revenue',
    icon: HiChartBar,
  },
];

// Admin sidebar links
export const adminSidebarLinks = [
  {
    id: 1,
    name: 'Overview',
    path: '/dashboard/admin',
    icon: HiHome,
  },
  {
    id: 2,
    name: 'Profile',
    path: '/dashboard/admin/profile',
    icon: HiUser,
  },
  {
    id: 3,
    name: 'Manage Tickets',
    path: '/dashboard/admin/tickets',
    icon: HiTicket,
  },
  {
    id: 4,
    name: 'Manage Users',
    path: '/dashboard/admin/users',
    icon: HiUsers,
  },
  {
    id: 5,
    name: 'Advertise Tickets',
    path: '/dashboard/admin/advertise',
    icon: HiSpeakerphone,
  },
];

// Get sidebar links by role
export const getSidebarLinks = (role) => {
  switch (role) {
    case 'admin':
      return adminSidebarLinks;
    case 'vendor':
      return vendorSidebarLinks;
    case 'user':
    default:
      return userSidebarLinks;
  }
};

export default {
  user: userSidebarLinks,
  vendor: vendorSidebarLinks,
  admin: adminSidebarLinks,
};
