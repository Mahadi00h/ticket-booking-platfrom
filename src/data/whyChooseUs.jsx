import {
  HiShieldCheck,
  HiClock,
  HiCurrencyDollar,
  HiSupport,
  HiDeviceMobile,
  HiLocationMarker,
} from 'react-icons/hi';

export const whyChooseUs = [
  {
    id: 1,
    title: 'Secure Booking',
    description: 'Your transactions are protected with industry-standard encryption and secure payment gateways.',
    icon: HiShieldCheck,
    color: 'text-green-500',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
  },
  {
    id: 2,
    title: 'Instant Confirmation',
    description: 'Get immediate booking confirmation via email and SMS. No waiting, no uncertainty.',
    icon: HiClock,
    color: 'text-blue-500',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
  },
  {
    id: 3,
    title: 'Best Prices',
    description: 'Compare prices across multiple operators and find the best deals for your journey.',
    icon: HiCurrencyDollar,
    color: 'text-amber-500',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
  },
  {
    id: 4,
    title: '24/7 Support',
    description: 'Our dedicated support team is available round the clock to assist you with any queries.',
    icon: HiSupport,
    color: 'text-purple-500',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
  },
  {
    id: 5,
    title: 'Mobile Friendly',
    description: 'Book tickets on the go with our fully responsive design. Works perfectly on all devices.',
    icon: HiDeviceMobile,
    color: 'text-pink-500',
    bgColor: 'bg-pink-100 dark:bg-pink-900/30',
  },
  {
    id: 6,
    title: 'Wide Coverage',
    description: 'Access tickets for buses, trains, launches, and planes across all major routes.',
    icon: HiLocationMarker,
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-100 dark:bg-cyan-900/30',
  },
];

export default whyChooseUs;
