export const COURSE_CATEGORIES = [
  { id: 'all', label: 'All Programs' },
  { id: 'jee', label: 'JEE Prep' },
  { id: 'neet', label: 'NEET Prep' },
  { id: 'cbse', label: 'CBSE Boards' },
  { id: 'foundation', label: 'Foundation' },
];

export const INITIAL_COURSES = [
  {
    id: 1,
    title: "JEE Ultimate: Physics & Math Mastery",
    exam: 'jee',
    price: 14999,
    oldPrice: 19999,
    faculty: "Prof. S. Verma",
    rating: 4.9,
    students: "12k+",
    duration: "12 Months",
    lessons: "450+ Lectures",
    tag: "Bestseller",
    color: "blue",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800",
    features: ["Daily Practice Papers", "Live Doubt Sessions", "All India Test Series"]
  },
  {
    id: 2,
    title: "NEET Conqueror: Biology & Chemistry",
    exam: 'neet',
    price: 12499,
    oldPrice: 17500,
    faculty: "Dr. Ananya Ray",
    rating: 4.8,
    students: "8.5k+",
    duration: "10 Months",
    lessons: "380+ Lectures",
    tag: "Highest Rated",
    color: "rose",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800",
    features: ["NCERT Focused", "Weekly Mock Tests", "Personal Mentorship"]
  },
  {
    id: 3,
    title: "Class 12 CBSE: Science Stream Full Year",
    exam: 'cbse',
    price: 8999,
    oldPrice: 12000,
    faculty: "Mixed Faculty",
    rating: 4.7,
    students: "15k+",
    duration: "8 Months",
    lessons: "220+ Lectures",
    tag: "Popular",
    color: "green",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800",
    features: ["Board Exam Patterns", "Full Syllabus Revision", "Chapter-wise Notes"]
  },
  {
    id: 4,
    title: "Advanced Organic Chemistry Special",
    exam: 'neet',
    price: 4500,
    oldPrice: 5999,
    faculty: "Dr. R. Kapoor",
    rating: 4.9,
    students: "3.2k+",
    duration: "3 Months",
    lessons: "85+ Lectures",
    tag: "Specialist",
    color: "purple",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=800",
    features: ["Mechanisms Deep Dive", "Reaction Charts", "Previous Year Focus"]
  },
  {
    id: 5,
    title: "Class 10 Foundation: NTSE & Olympiad",
    exam: 'foundation',
    price: 7499,
    oldPrice: 9999,
    faculty: "Mr. Vivek Shah",
    rating: 4.8,
    students: "5k+",
    duration: "12 Months",
    lessons: "300+ Lectures",
    tag: "Early Bird",
    color: "amber",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
    features: ["Concept Building", "Logical Reasoning", "Scholarship Prep"]
  },
  {
    id: 6,
    title: "Math Shortcut Tricks for Competitive Exams",
    exam: 'jee',
    price: 2999,
    oldPrice: 4500,
    faculty: "Prof. S. Verma",
    rating: 4.9,
    students: "20k+",
    duration: "2 Months",
    lessons: "50+ Videos",
    tag: "Skill Booster",
    color: "indigo",
    image: "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?auto=format&fit=crop&q=80&w=800",
    features: ["Vedic Math Techniques", "Mental Math", "Speed Calculation"]
  }
];

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumSignificantDigits: 5
  }).format(price);
};