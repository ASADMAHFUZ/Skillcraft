import Link from "next/link";
import { IconArrowRight } from "./Icons";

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
  imageTone: string;
};

const cover: Record<string, string> = {
  orange: "from-[#ff9a1f] via-[#ff7a18] to-[#e85d04]",
  dark: "from-[#2a2e36] via-[#1a1d24] to-[#0f1115]",
  warm: "from-[#ffd23f] via-[#ffb347] to-[#ff8a1f]",
  amber: "from-[#ffe08a] via-[#ffc94a] to-[#ff9a1f]",
};

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_10px_35px_rgba(15,17,21,0.05)] transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(255,122,24,0.12)]">
      <div className={`relative h-44 bg-gradient-to-br ${cover[course.imageTone] ?? cover.orange} p-4`}>
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white,transparent_35%),radial-gradient(circle_at_80%_70%,white,transparent_30%)]" />
        <div className="relative z-10 flex gap-2">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-brand-orange-deep">
            {course.status}
          </span>
          <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-bold text-white">
            {course.admission}
          </span>
        </div>
        <p className="absolute bottom-4 left-4 right-4 z-10 text-lg font-extrabold leading-tight text-white drop-shadow">
          {course.category}
        </p>
      </div>

      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-brand-orange-deep">
          {course.category}
        </p>
        <h3 className="mt-1 line-clamp-2 text-lg font-bold text-ink">{course.title}</h3>
        <p className="mt-2 text-sm text-muted">By {course.instructor}</p>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-ink-soft">
          <span className="rounded-lg bg-surface-soft px-2.5 py-2 font-semibold">
            {course.lessons} Lessons
          </span>
          <span className="rounded-lg bg-surface-soft px-2.5 py-2 font-semibold">
            {course.assignments} Assignments
          </span>
          <span className="rounded-lg bg-surface-soft px-2.5 py-2 font-semibold">
            Batch {course.batch}
          </span>
          <span className="rounded-lg bg-surface-soft px-2.5 py-2 font-semibold">
            {course.duration}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted line-through">
              {course.oldPrice.toLocaleString()} Tk
            </p>
            <p className="text-lg font-extrabold text-success">
              {course.price.toLocaleString()} Tk
            </p>
          </div>
          <Link
            href={`/courses#${course.id}`}
            className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3.5 py-2 text-sm font-bold text-brand-orange-deep transition hover:bg-orange-100"
          >
            View Details <IconArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
