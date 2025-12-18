const siteConfig = {
  name: 'TicketBari',
  tagline: 'Your Travel Partner',
  description: 'Book bus, train, launch & flight tickets easily',
  
  // Contact Information
  contact: {
    email: 'support@ticketbari.com',
    phone: '+880 1234-567890',
    address: 'Dhaka, Bangladesh',
    facebook: 'https://facebook.com/ticketbari',
    twitter: 'https://twitter.com/ticketbari',
    instagram: 'https://instagram.com/ticketbari',
  },

  // Default pagination
  pagination: {
    defaultLimit: 9,
    options: [6, 9, 12, 15],
  },

  // Transport types
  transportTypes: ['bus', 'train', 'launch', 'plane'],

  // Available perks
  perks: [
    { id: 'ac', label: 'AC', icon: 'ac' },
    { id: 'wifi', label: 'WiFi', icon: 'wifi' },
    { id: 'breakfast', label: 'Breakfast', icon: 'food' },
    { id: 'lunch', label: 'Lunch', icon: 'food' },
    { id: 'dinner', label: 'Dinner', icon: 'food' },
    { id: 'snacks', label: 'Snacks', icon: 'food' },
    { id: 'blanket', label: 'Blanket', icon: 'blanket' },
    { id: 'pillow', label: 'Pillow', icon: 'pillow' },
    { id: 'entertainment', label: 'Entertainment', icon: 'tv' },
    { id: 'charging_port', label: 'Charging Port', icon: 'charging' },
  ],

  // Currency
  currency: {
    code: 'USD',
    symbol: '$',
    locale: 'en-US',
  },

  // Image placeholders
  placeholders: {
    avatar: 'https://i.ibb.co/MBtjqXQ/no-avatar.png',
    ticket: 'https://i.ibb.co/placeholder-ticket.png',
  },
};

export default siteConfig;
