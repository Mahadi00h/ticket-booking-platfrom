export const locations = [
  { id: 1, name: 'Dhaka', division: 'Dhaka' },
  { id: 2, name: 'Chittagong', division: 'Chittagong' },
  { id: 3, name: 'Cox\'s Bazar', division: 'Chittagong' },
  { id: 4, name: 'Sylhet', division: 'Sylhet' },
  { id: 5, name: 'Rajshahi', division: 'Rajshahi' },
  { id: 6, name: 'Khulna', division: 'Khulna' },
  { id: 7, name: 'Barisal', division: 'Barisal' },
  { id: 8, name: 'Rangpur', division: 'Rangpur' },
  { id: 9, name: 'Mymensingh', division: 'Mymensingh' },
  { id: 10, name: 'Comilla', division: 'Chittagong' },
  { id: 11, name: 'Gazipur', division: 'Dhaka' },
  { id: 12, name: 'Narayanganj', division: 'Dhaka' },
  { id: 13, name: 'Bogra', division: 'Rajshahi' },
  { id: 14, name: 'Jessore', division: 'Khulna' },
  { id: 15, name: 'Dinajpur', division: 'Rangpur' },
  { id: 16, name: 'Tangail', division: 'Dhaka' },
  { id: 17, name: 'Brahmanbaria', division: 'Chittagong' },
  { id: 18, name: 'Savar', division: 'Dhaka' },
  { id: 19, name: 'Narsingdi', division: 'Dhaka' },
  { id: 20, name: 'Faridpur', division: 'Dhaka' },
  { id: 21, name: 'Kushtia', division: 'Khulna' },
  { id: 22, name: 'Pabna', division: 'Rajshahi' },
  { id: 23, name: 'Noakhali', division: 'Chittagong' },
  { id: 24, name: 'Feni', division: 'Chittagong' },
  { id: 25, name: 'Habiganj', division: 'Sylhet' },
];

export const locationNames = locations.map((loc) => loc.name);

export const locationsByDivision = locations.reduce((acc, loc) => {
  if (!acc[loc.division]) {
    acc[loc.division] = [];
  }
  acc[loc.division].push(loc);
  return acc;
}, {});

export const divisions = [...new Set(locations.map((loc) => loc.division))];

export default locations;
