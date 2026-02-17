import React from 'react';
import { Wifi, Coffee, Wind, Tv } from 'lucide-react';

export const ROOM_CATEGORIES = [
  { id: 'all', label: 'All Stays' },
  { id: 'suite', label: 'Suites' },
  { id: 'villa', label: 'Private Villas' },
  { id: 'penthouse', label: 'Penthouses' },
];

export const AMENITIES = {
  wifi: { icon: <Wifi size={16} />, label: 'Fast Wifi' },
  breakfast: { icon: <Coffee size={16} />, label: 'Breakfast' },
  ac: { icon: <Wind size={16} />, label: 'Climate Control' },
  tv: { icon: <Tv size={16} />, label: 'Smart TV' },
};

export const INITIAL_ROOMS = [
  {
    id: 1,
    name: "The Royal Obsidian Suite",
    category: 'suite',
    price: 450,
    size: "65m²",
    guests: 2,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1000",
    amenities: ['wifi', 'breakfast', 'ac', 'tv'],
    description: "Dark moody interiors with floor-to-ceiling windows overlooking the city skyline."
  },
  {
    id: 2,
    name: "Coastal Dune Villa",
    category: 'villa',
    price: 850,
    size: "120m²",
    guests: 4,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1000",
    amenities: ['wifi', 'ac', 'tv'],
    description: "Direct beach access with a private plunge pool and sandstone interiors."
  },
  {
    id: 3,
    name: "Skyline Penthouse",
    category: 'penthouse',
    price: 1200,
    size: "200m²",
    guests: 6,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000",
    amenities: ['wifi', 'breakfast', 'ac', 'tv'],
    description: "The pinnacle of luxury. 360-degree views, private chef service available."
  },
  {
    id: 4,
    name: "Garden Sanctuary",
    category: 'suite',
    price: 380,
    size: "50m²",
    guests: 2,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000",
    amenities: ['wifi', 'breakfast'],
    description: "Surrounded by lush tropical flora, a quiet escape for nature lovers."
  },
  {
    id: 5,
    name: "Minimalist Loft",
    category: 'suite',
    price: 320,
    size: "45m²",
    guests: 2,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1000",
    amenities: ['wifi', 'ac'],
    description: "Japanese-inspired minimalism with tatami mats and low profile furniture."
  },
  {
    id: 6,
    name: "Alpine Lodge",
    category: 'villa',
    price: 600,
    size: "90m²",
    guests: 5,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=1000",
    amenities: ['wifi', 'tv', 'breakfast'],
    description: "Cozy fireplace vibes with modern amenities, perfect for winter retreats."
  }
];

export const formatPrice = (price) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);