import { 
  FaBus, 
  FaTrain, 
  FaShip, 
  FaPlane 
} from 'react-icons/fa';

export const transportTypes = [
  {
    id: 'bus',
    name: 'Bus',
    icon: FaBus,
    color: 'text-orange-500',
    bgColor: 'bg-orange-100',
    darkBgColor: 'dark:bg-orange-900/30',
    description: 'Comfortable bus journeys',
  },
  {
    id: 'train',
    name: 'Train',
    icon: FaTrain,
    color: 'text-blue-500',
    bgColor: 'bg-blue-100',
    darkBgColor: 'dark:bg-blue-900/30',
    description: 'Fast and reliable train services',
  },
  {
    id: 'launch',
    name: 'Launch',
    icon: FaShip,
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-100',
    darkBgColor: 'dark:bg-cyan-900/30',
    description: 'Scenic waterway travels',
  },
  {
    id: 'plane',
    name: 'Plane',
    icon: FaPlane,
    color: 'text-purple-500',
    bgColor: 'bg-purple-100',
    darkBgColor: 'dark:bg-purple-900/30',
    description: 'Quick air travel',
  },
];

export const getTransportType = (id) => {
  return transportTypes.find((type) => type.id === id) || transportTypes[0];
};

export const transportTypeOptions = transportTypes.map((type) => ({
  value: type.id,
  label: type.name,
}));

export default transportTypes;
