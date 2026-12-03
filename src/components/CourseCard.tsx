import Link from "next/link";
import type { Course } from "@/data/site";

function formatPrice(n: number) {
  return Number(n).toLocaleString() + " Tk";
}

export default function CourseCard({ course }: { course: Course }) {
  const coverStyle = {
    backgroundImage: `linear-gradient(180deg,rgba(15,17,21,.15),rgba(15,17,21,.72)),url('${course.image}')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  } as const;

  return (
    <article className="course-card" id={course.id}>
      <div
        className={`course-cover has-image ${course.tone === "orange" ? "" : course.tone}`}
        style={coverStyle}
      >
        <div className="badges">
          <span className="badge">{course.status}</span>
          <span className="badge dark">{course.admission}</span>
        </div>
        <h3 style={{ marginTop: "3rem", fontSize: "1.15rem" }}>{course.category}</h3>
      </div>
      <div className="course-body">
        <div className="course-cat">{course.category}</div>
        <h3>{course.title}</h3>
        <p className="muted" style={{ marginTop: "0.45rem", fontSize: "0.88rem" }}>
          By {course.instructor}
        </p>
        <div className="course-meta">
          <span>{course.lessons} Lessons</span>
          <span>{course.assignments} Assignments</span>
          <span>Batch {course.batch}</span>
          <span>{course.duration}</span>
        </div>
        <div className="course-footer">
          <div className="price">
            <div className="old">{formatPrice(course.oldPrice)}</div>
            <div className="now">{formatPrice(course.price)}</div>
          </div>
          <Link
            className="btn btn-outline"
            style={{ padding: "0.55rem 0.9rem", fontSize: "0.85rem" }}
            href={`/courses#${course.id}`}
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}