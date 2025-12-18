import { 
  HiHome, 
  HiTicket, 
  HiViewGrid,
  HiInformationCircle,
  HiPhone 
} from 'react-icons/hi';

export const navLinks = [
  {
    id: 1,
    name: 'Home',
    path: '/',
    icon: HiHome,
  },
  {
    id: 2,
    name: 'All Tickets',
    path: '/tickets',
    icon: HiTicket,
    private: true,
  },
  {
    id: 3,
    name: 'Dashboard',
    path: '/dashboard',
    icon: HiViewGrid,
    private: true,
  },
];

export const footerLinks = {
  quickLinks: [
    { name: 'Home', path: '/' },
    { name: 'All Tickets', path: '/tickets' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ],
  support: [
    { name: 'FAQs', path: '/faqs' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Refund Policy', path: '/refund-policy' },
  ],
};

export default navLinks;
