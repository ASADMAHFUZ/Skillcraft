export const site = {
  name: "Skillcraft",
  email: "support@skillcraft.com",
  phone: "+880 1700-000000",
  address: "Dhaka, Bangladesh",
};

export const nav = [
  { href: "/", label: "Home", id: "home" },
  { href: "/courses", label: "All Courses", id: "courses" },
  { href: "/blog", label: "Blog", id: "blog" },
  { href: "/about", label: "About Us", id: "about" },
  { href: "/contact", label: "Contact", id: "contact" },
];

export const stats = [
  { label: "Total Learners", value: "200+", tone: "warm" },
  { label: "Experience Teachers", value: "10+", tone: "amber" },
  { label: "Success Rate", value: "90%", tone: "soft" },
  { label: "Course Available", value: "5+", tone: "peach" },
];

export const categories = [
  { title: "All Courses", courses: 5, workshops: 2, icon: "ALL" },
  { title: "Apps Development", courses: 1, workshops: 0, icon: "APP" },
  { title: "Web Development", courses: 1, workshops: 0, icon: "</>" },
  { title: "English Courses", courses: 0, workshops: 1, icon: "EN" },
  { title: "Video Editing", courses: 1, workshops: 0, icon: "VID" },
  { title: "Graphic Design", courses: 1, workshops: 0, icon: "GFX" },
  { title: "UI/UX Design", courses: 1, workshops: 0, icon: "UX" },
];

export type Course = {
  id: string;
  title: string;
  category: string;
  instructor: string;
  lessons: number;
  assignments: number;
  batch: string;
  duration: string;
  price: number;
  oldPrice: number;
  status: string;
  admission: string;
  tone: string;
  image: string;
};

export const courses: Course[] = [
  {
    id: "flutter-batch-18",
    title: "Flutter Apps Development Basic to Advance (Batch 18th)",
    category: "Apps Development",
    instructor: "Skillcraft Mentor",
    lessons: 48,
    assignments: 30,
    batch: "18th",
    duration: "5 Months",
    price: 3500,
    oldPrice: 5000,
    status: "Live",
    admission: "Admission Open",
    tone: "orange",
    image: "/assets/courses/flutter.jpg",
  },
  {
    id: "django-mastering",
    title: "Django Mastering Basic to Advanced",
    category: "Web Development",
    instructor: "Skillcraft Mentor",
    lessons: 42,
    assignments: 24,
    batch: "5th",
    duration: "4 Months",
    price: 3200,
    oldPrice: 4500,
    status: "Live",
    admission: "Admission Open",
    tone: "dark",
    image: "/assets/courses/django.jpg",
  },
  {
    id: "uiux-foundations",
    title: "UI/UX Design Foundations for Beginners",
    category: "UI/UX Design",
    instructor: "Skillcraft Mentor",
    lessons: 28,
    assignments: 16,
    batch: "3rd",
    duration: "3 Months",
    price: 2800,
    oldPrice: 4000,
    status: "Recorded",
    admission: "Admission Open",
    tone: "warm",
    image: "/assets/courses/uiux.jpg",
  },
  {
    id: "video-editing-pro",
    title: "Professional Video Editing Masterclass",
    category: "Video Editing",
    instructor: "Skillcraft Mentor",
    lessons: 36,
    assignments: 20,
    batch: "2nd",
    duration: "3 Months",
    price: 2500,
    oldPrice: 3800,
    status: "Live",
    admission: "Admission Open",
    tone: "amber",
    image: "/assets/courses/video.jpg",
  },
];

export const reviews = [
  {
    name: "Rudro Dotto",
    course: "Flutter Apps Development Basic to Advance",
    text: "The course is beautifully structured and the teaching style is excellent. Live classes let me ask questions freely and get solutions quickly.",
  },
  {
    name: "MD. Jahidul Alam",
    course: "Flutter Apps Development Basic to Advance",
    text: "Course module is very advanced. Mentors are active and supportive throughout the journey. Highly recommended.",
  },
  {
    name: "Limon Rahman",
    course: "Django Mastering Basic to Advanced",
    text: "Clear explanations and hands-on projects helped me understand backend development deeply.",
  },
];

export const posts = [
  {
    title: "How to Start Flutter the Right Way",
    date: "Nov 18, 2026",
    excerpt: "A practical roadmap from Dart basics to publishing your first app.",
  },
  {
    title: "Turn Skills into Freelance Income",
    date: "Nov 02, 2026",
    excerpt: "Convert course projects into client-ready portfolio work.",
  },
  {
    title: "Live Classes vs Recorded Lessons",
    date: "Oct 21, 2026",
    excerpt: "Which format helps you learn faster — and how Skillcraft combines both.",
  },
];
