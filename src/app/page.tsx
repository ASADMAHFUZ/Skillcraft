import Categories from "@/components/Categories";
import CoursesSection from "@/components/CoursesSection";
import CTA from "@/components/CTA";
import Hero from "@/components/Hero";
import Reviews from "@/components/Reviews";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <CoursesSection />
      <Reviews />
      <CTA />
    </>
  );
}
