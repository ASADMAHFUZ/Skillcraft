import Link from "next/link";
import { stats } from "@/data/site";
import { IconCap, IconShield, IconStar, IconUsers } from "./Icons";

const toneMap: Record<string, string> = {
  warm: "bg-[#fff1e8] text-brand-orange-deep",
  amber: "bg-[#fff6d9] text-[#c47a00]",
  soft: "bg-[#eefcf3] text-success",
  peach: "bg-[#fff0f4] text-[#d9486d]",
};

const icons = [IconUsers, IconCap, IconShield, IconStar];

export default function Hero() {
  return (
    <section className="hero-grid relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
        <div className="fade-up">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-orange-deep">
            The Best eLearning Platform
          </p>
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.12] text-ink md:text-5xl lg:text-[3.35rem]">
            Level up your <span className="gradient-text">Skills</span> with the Best{" "}
            <span className="gradient-text">Online Courses</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted md:text-lg">
            Learn from industry experts anytime, anywhere and gain the practical skills you need
            to achieve your goals.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/courses" className="btn-primary">
              Start Learning →
            </Link>
            <Link href="/courses" className="btn-outline">
              Explore Courses
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((item, i) => {
              const Icon = icons[i];
              return (
                <div
                  key={item.label}
                  className={`rounded-2xl p-3.5 shadow-sm ${toneMap[item.tone]}`}
                >
                  <Icon className="mb-2 h-5 w-5" />
                  <p className="text-xl font-extrabold text-ink">{item.value}</p>
                  <p className="mt-0.5 text-[11px] font-semibold leading-tight text-ink-soft/80">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative fade-up">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-yellow/30 via-transparent to-brand-orange/25 blur-2xl" />
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="space-y-3 md:space-y-4">
              <div className="float-soft overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-[#ffb347] to-[#ff7a18] p-5 text-white shadow-lg">
                <p className="text-sm font-semibold opacity-90">Live Mentorship</p>
                <p className="mt-8 text-2xl font-extrabold leading-tight">
                  Learn with real projects
                </p>
              </div>
              <div className="overflow-hidden rounded-[1.4rem] border border-border bg-white p-4 shadow-md">
                <div className="mb-3 h-28 rounded-xl bg-[linear-gradient(135deg,#ffe8c2,#ffd08a)]" />
                <p className="text-sm font-bold text-ink">Certificate Ready Paths</p>
                <p className="mt-1 text-xs text-muted">Validated skills for your career</p>
              </div>
            </div>
            <div className="mt-6 space-y-3 md:mt-10 md:space-y-4">
              <div className="overflow-hidden rounded-[1.4rem] border border-border bg-white p-4 shadow-md">
                <div className="mb-3 h-28 rounded-xl bg-[linear-gradient(135deg,#2a2e36,#0f1115)]" />
                <p className="text-sm font-bold text-ink">Recorded Masterclasses</p>
                <p className="mt-1 text-xs text-muted">Learn at your own pace</p>
              </div>
              <div
                className="float-soft overflow-hidden rounded-[1.4rem] bg-ink p-5 text-white shadow-lg"
                style={{ animationDelay: "1.2s" }}
              >
                <p className="text-sm font-semibold text-brand-yellow">Community Support</p>
                <p className="mt-8 text-2xl font-extrabold leading-tight">
                  24/7 guidance for learners
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
