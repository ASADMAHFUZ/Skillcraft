import Link from "next/link";
import { courses } from "@/data/site";
import CourseCard from "./CourseCard";
import { IconArrowRight } from "./Icons";

export default function CoursesSection() {
  return (
    <section className="bg-surface-soft py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Explore All Courses</h2>
            <p className="mt-2 text-muted">
              Live and recorded programs designed for career-ready skills.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-sm font-bold text-brand-orange-deep hover:underline"
          >
            View all courses <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
