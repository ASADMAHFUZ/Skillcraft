import type { Metadata } from "next";
import CourseCard from "@/components/CourseCard";
import { categories, courses } from "@/data/site";

export const metadata: Metadata = {
  title: "All Courses",
};

export default function CoursesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Skillcraft Courses</p>
          <h1>All Courses</h1>
          <p className="lead">
            Choose from live interactive batches and recorded masterclasses designed for practical
            skill growth.
          </p>
          <div className="chips">
            {categories.map((c) => (
              <span key={c.title} className="chip">
                {c.title}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="course-grid">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}