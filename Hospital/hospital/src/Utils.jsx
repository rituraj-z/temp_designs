import React from 'react';
import { Heart, Brain, Stethoscope, Activity, Thermometer, FlaskConical } from 'lucide-react';

export const DEPARTMENTS = [
  { id: 'all', label: 'All Specialties' },
  { id: 'cardiology', label: 'Cardiology', icon: <Heart size={16} /> },
  { id: 'neurology', label: 'Neurology', icon: <Brain size={16} /> },
  { id: 'pediatrics', label: 'Pediatrics', icon: <Stethoscope size={16} /> },
  { id: 'general', label: 'General Medicine', icon: <Activity size={16} /> },
  { id: 'radiology', label: 'Radiology', icon: <FlaskConical size={16} /> },
];

export const DOCTORS = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    specialty: "cardiology",
    fee: 120,
    experience: "12 Years",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1559839734-2b71f1e3c7e5?auto=format&fit=crop&q=80&w=800",
    description: "Specializing in non-invasive cardiology and preventative heart health.",
    availability: "Mon, Wed, Fri"
  },
  {
    id: 2,
    name: "Dr. James Wilson",
    specialty: "neurology",
    fee: 150,
    experience: "15 Years",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800",
    description: "Expert in neuro-oncology and cognitive disorders. Ivy League trained.",
    availability: "Tue, Thu"
  },
  {
    id: 3,
    name: "Dr. Elena Rodriguez",
    specialty: "pediatrics",
    fee: 95,
    experience: "8 Years",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800",
    description: "Passionate about child development and family-centered pediatric care.",
    availability: "Mon - Fri"
  },
  {
    id: 4,
    name: "Dr. Michael Park",
    specialty: "general",
    fee: 80,
    experience: "20 Years",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=800",
    description: "Experienced general practitioner focused on holistic wellness and chronic care.",
    availability: "Weekends"
  },
  {
    id: 5,
    name: "Dr. Amara Okafor",
    specialty: "radiology",
    fee: 180,
    experience: "10 Years",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=800",
    description: "Specialist in advanced diagnostic imaging and interventional radiology.",
    availability: "Wed, Sat"
  },
  {
    id: 6,
    name: "Dr. Thomas Wright",
    specialty: "cardiology",
    fee: 140,
    experience: "18 Years",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
    description: "Senior consultant in cardiac surgery and vascular procedures.",
    availability: "Tue, Fri"
  }
];

export const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);