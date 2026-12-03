import type { Metadata } from "next";
import CourseCard from "@/components/CourseCard";
import { categories, courses } from "@/data/site";

export const metadata: Metadata = {
  title: "All Courses",
  description: "Browse live and recorded Skillcraft courses across development, design, and more.",
};

export default function CoursesPage() {
  return (
    <div className="bg-surface-soft">
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange-deep">
            Skillcraft Courses
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold text-ink md:text-5xl">
            All Courses
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            Choose from live interactive batches and recorded masterclasses designed for practical
            skill growth.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat.title}
                className="rounded-full border border-border bg-white px-3.5 py-1.5 text-sm font-semibold text-ink-soft"
              >
                {cat.title}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <div key={course.id} id={course.id}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
