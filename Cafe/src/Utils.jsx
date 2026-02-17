import { useState } from 'react';
import { Coffee, Croissant, Star } from 'lucide-react';

/* ==========================================
 * DATA CONSTANTS
 * ========================================== */

export const CATEGORIES = [
  { id: 'coffee', name: 'Specialty Coffee', icon: <Coffee size={20} /> },
  { id: 'pastry', name: 'Fresh Pastries', icon: <Croissant size={20} /> },
  { id: 'breakfast', name: 'All Day Breakfast', icon: <Star size={20} /> },
];

export const MENU_ITEMS = [
  {
    id: 1,
    category: 'coffee',
    name: "Velvet Latte",
    description: "Double shot espresso with steamed oat milk and agave syrup.",
    price: 5.50,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: 2,
    category: 'coffee',
    name: "Ethiopian Pour Over",
    description: "Floral notes with a hint of blueberry. Light roast.",
    price: 4.75,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
    popular: false
  },
  {
    id: 3,
    category: 'pastry',
    name: "Almond Croissant",
    description: "Buttery layers filled with rich almond cream and topped with flakes.",
    price: 4.25,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: 4,
    category: 'pastry',
    name: "Pistachio Muffin",
    description: "Moist muffin with crushed pistachios and a lemon glaze.",
    price: 3.95,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1563804803-b097b6920f77?auto=format&fit=crop&q=80&w=800",
    popular: false
  },
  {
    id: 5,
    category: 'breakfast',
    name: "Avocado Toast",
    description: "Sourdough, smashed avo, chili flakes, radish, and poached egg.",
    price: 12.00,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1588137372308-15f75323ca8d?auto=format&fit=crop&q=80&w=800",
    popular: true
  },
  {
    id: 6,
    category: 'breakfast',
    name: "Acai Bowl",
    description: "Organic acai, granola, banana, berries, and honey.",
    price: 10.50,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=800",
    popular: false
  },
];

export const REVIEWS = [
  { id: 1, name: "Sarah J.", text: "The atmosphere is unmatched. Best latte in the city!", role: "Regular" },
  { id: 2, name: "Mike T.", text: "Perfect spot for remote work. Fast wifi and great music.", role: "Digital Nomad" },
  { id: 3, name: "Elena R.", text: "The almond croissants are sinful. Highly recommend.", role: "Foodie" },
];

/* ==========================================
 * CUSTOM HOOKS
 * ========================================== */

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
};