export const site = {
  name: "Skillcraft",
  tagline: "Online Live & Recorded Skill Development Platform",
  description:
    "Level up your skills with live interactive courses, recorded masterclasses, and expert mentorship on Skillcraft.",
  email: "support@skillcraft.com",
  phone: "+880 1700-000000",
  address: "Dhaka, Bangladesh",
  social: {
    facebook: "#",
    youtube: "#",
    linkedin: "#",
    instagram: "#",
    twitter: "#",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "All Courses", hasDropdown: true },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { label: "Total Learners", value: "1,500+", tone: "warm" },
  { label: "Experience Teachers", value: "10+", tone: "amber" },
  { label: "Success Rate", value: "90%", tone: "soft" },
  { label: "Course Available", value: "5+", tone: "peach" },
];

export const categories = [
  {
    title: "All Courses",
    courses: 5,
    workshops: 2,
    icon: "layers",
  },
  {
    title: "Apps Development",
    courses: 1,
    workshops: 0,
    icon: "mobile",
  },
  {
    title: "Web Development",
    courses: 1,
    workshops: 0,
    icon: "code",
  },
  {
    title: "English Courses",
    courses: 0,
    workshops: 1,
    icon: "book",
  },
  {
    title: "Video Editing",
    courses: 1,
    workshops: 0,
    icon: "video",
  },
  {
    title: "Graphic Design",
    courses: 1,
    workshops: 0,
    icon: "palette",
  },
  {
    title: "UI/UX Design",
    courses: 1,
    workshops: 0,
    icon: "pen",
  },
];

export const courses = [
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
    imageTone: "orange",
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
    imageTone: "dark",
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
    imageTone: "warm",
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
    imageTone: "amber",
  },
];

export const reviews = [
  {
    name: "Rudro Dotto",
    course: "Flutter Apps Development Basic to Advance",
    rating: 5,
    text: "The course is beautifully structured and the teaching style is excellent. Live classes let me ask questions freely, get solutions quickly, and 24/7 support is always there.",
  },
  {
    name: "MD. Jahidul Alam",
    course: "Flutter Apps Development Basic to Advance",
    rating: 5,
    text: "Course module is very advanced. Mentors are active and supportive throughout the journey. Highly recommended for beginners and career switchers.",
  },
  {
    name: "Limon Rahman",
    course: "Django Mastering Basic to Advanced",
    rating: 5,
    text: "Clear explanations and hands-on projects helped me understand backend development deeply. I built real portfolio projects during the course.",
  },
];

export const blogPosts = [
  {
    slug: "how-to-start-flutter",
    title: "How to Start Flutter the Right Way",
    excerpt:
      "A practical roadmap from Dart basics to publishing your first app on the Play Store.",
    date: "Nov 18, 2026",
  },
  {
    slug: "freelance-with-skills",
    title: "Turn Skills into Freelance Income",
    excerpt:
      "Learn how Skillcraft students convert course projects into client-ready portfolios.",
    date: "Nov 02, 2026",
  },
  {
    slug: "live-vs-recorded",
    title: "Live Classes vs Recorded Lessons",
    excerpt:
      "Which format helps you learn faster — and how Skillcraft combines both for better results.",
    date: "Oct 21, 2026",
  },
];
