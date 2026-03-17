export const courses = [
  {
    id: 1,
    title: "Advanced Mathematics for Computer Science",
    instructor: "Dr. Emily Smith",
    price: 49.99,
    description: "Master calculus, linear algebra, and discrete math fundamentals for CS students.",
    image: "https://images.unsplash.com/photo-1509228468518-180dd482180c?w=400&h=250&fit=crop",
    category: "Mathematics"
  },
  {
    id: 2,
    title: "Introduction to Quantum Physics",
    instructor: "Prof. Richard Feynman",
    price: 59.99,
    description: "Explore the fascinating world of quantum mechanics and particle physics.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=250&fit=crop",
    category: "Physics"
  },
  {
    id: 3,
    title: "Organic Chemistry Deep Dive",
    instructor: "Dr. Alice Green",
    price: 39.99,
    description: "Comprehensive guide to carbon-based reactions, structures, and properties.",
    image: "https://images.unsplash.com/photo-1532187875605-2fe358a7142d?w=400&h=250&fit=crop",
    category: "Chemistry"
  },
  {
    id: 4,
    title: "Data Structures & Algorithms",
    instructor: "Kevin Zhang",
    price: 44.99,
    description: "Learn to build efficient programs with fundamental algorithms and data structures.",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop",
    category: "Computer Science"
  }
];

export const syllabus = [
  {
    subject: "Computer Science",
    modules: [
      { id: 1, name: "Programming Basics", topics: ["Variables", "Loops", "Functions", "Objects"] },
      { id: 2, name: "Web Development", topics: ["HTML5", "CSS3", "JavaScript ES6+", "React"] },
      { id: 3, name: "Database Management", topics: ["SQL", "NoSQL", "Indexing", "Normalization"] }
    ]
  },
  {
    subject: "Physics",
    modules: [
      { id: 1, name: "Mechanics", topics: ["Newton's Laws", "Circular Motion", "Energy Conservation"] },
      { id: 2, name: "Thermodynamics", topics: ["Heat", "Laws of Thermodynamics", "Entropy"] },
      { id: 3, name: "Optics", topics: ["Reflection", "Refraction", "Lenses", "Wave Theory"] }
    ]
  }
];

export const samplePapers = [
  { id: 1, subject: "Mathematics", year: 2024, type: "Final Exam", link: "#" },
  { id: 2, subject: "Physics", year: 2024, type: "Mid-Term", link: "#" },
  { id: 3, subject: "Computer Science", year: 2023, type: "Practice Paper", link: "#" },
  { id: 4, subject: "Chemistry", year: 2024, type: "Final Exam", link: "#" }
];
