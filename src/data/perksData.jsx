import {
  FaSnowflake,
  FaWifi,
  FaUtensils,
  FaCoffee,
  FaBed,
  FaTv,
  FaPlug,
  FaCookie,
} from 'react-icons/fa';
import { GiPillow } from 'react-icons/gi';

export const perksData = [
  {
    id: 'ac',
    name: 'AC',
    label: 'Air Conditioning',
    icon: FaSnowflake,
    color: 'text-blue-500',
  },
  {
    id: 'wifi',
    name: 'WiFi',
    label: 'Free WiFi',
    icon: FaWifi,
    color: 'text-green-500',
  },
  {
    id: 'breakfast',
    name: 'Breakfast',
    label: 'Breakfast Included',
    icon: FaCoffee,
    color: 'text-amber-500',
  },
  {
    id: 'lunch',
    name: 'Lunch',
    label: 'Lunch Included',
    icon: FaUtensils,
    color: 'text-orange-500',
  },
  {
    id: 'dinner',
    name: 'Dinner',
    label: 'Dinner Included',
    icon: FaUtensils,
    color: 'text-red-500',
  },
  {
    id: 'snacks',
    name: 'Snacks',
    label: 'Snacks Provided',
    icon: FaCookie,
    color: 'text-yellow-600',
  },
  {
    id: 'blanket',
    name: 'Blanket',
    label: 'Blanket Provided',
    icon: FaBed,
    color: 'text-indigo-500',
  },
  {
    id: 'pillow',
    name: 'Pillow',
    label: 'Pillow Provided',
    icon: GiPillow,
    color: 'text-purple-500',
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    label: 'Entertainment System',
    icon: FaTv,
    color: 'text-pink-500',
  },
  {
    id: 'charging_port',
    name: 'Charging Port',
    label: 'Charging Port Available',
    icon: FaPlug,
    color: 'text-gray-500',
  },
];

export const getPerkById = (id) => {
  return perksData.find((perk) => perk.id === id);
};

export const getPerksByIds = (ids = []) => {
  return ids.map((id) => getPerkById(id)).filter(Boolean);
};

export const perkOptions = perksData.map((perk) => ({
  value: perk.id,
  label: perk.name,
}));

export default perksData;
