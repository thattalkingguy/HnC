import Link from "next/link";

import { learningCourses } from "@/app/lib/learningCourses";
import { learningPartners } from "@/app/lib/learningPartners";

export const metadata = { title: "HnC Academy | Practical Learning Resources", description: "Explore learning pathways, practical study guidance and independent course catalogues through HangoutsNChill Academy." };


const plannedCourses = [
  {
    title: "Digital Growth Fundamentals",
    description:
      "A planned introduction to choosing a digital business idea, understanding an audience, setting practical goals and building a simple online presence.",
    tag: "Beginner",
  },
  {
    title: "Content Strategy Lab",
    description:
      "A planned practical course on audience research, content pillars, editorial calendars, useful publishing routines and measuring engagement.",
    tag: "Intermediate",
  },
  {
    title: "Monetization Playbook",
    description:
      "A planned guide to pricing products and services, understanding business costs, choosing suitable revenue models and evaluating results.",
    tag: "Advanced",
  },
];

const categories = [
  "🤖 AI & Technology",
  "💻 Digital Skills",
  "📈 Business",
  "📣 Digital Marketing",
  "🏠 Real Estate",
  "💰 Finance",
  "🎨 Design",
  "🧑🏽‍💼 Career Skills",
];

const learningPlan = [
  {
    week: "Week 1",
    title: "Choose one skill",
    detail:
      "Pick a specific skill that supports a real goal. Read the course outline and note the time, tools and prerequisites required.",
  },
  {
    week: "Week 2",
    title: "Learn and practise",
    detail:
      "Study in short, consistent sessions. Recreate examples and write down questions instead of only watching lessons.",
  },
  {
    week: "Week 3",
    title: "Build something",
    detail:
      "Apply the skill to a small project, such as a sample campaign, spreadsheet, design, landing page or written analysis.",
  },
  {
    week: "Week 4",
    title: "Review your progress",
    detail:
      "Finish the project, ask for feedback, identify gaps and decide what to practise next. Save your work as evidence of learning.",
  },
];

export default function AcademyPage() {
  const activeLearningCourses = learningCourses.filter(
    (course) => course.active
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <section className="overflow-hidden rounded-[2rem] bg-slate-900 p-8 text-white shadow-sm md:p-12">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">
              HnC Academy
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              Learn Free. Grow Free.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Find learning resources, compare course options and turn new
              knowledge into practical work. HnC Academy brings together
              learning guides created for this community and discovery links
              to independent education providers.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                🎓 Learning resources
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">
                🤖 Ayo can help you navigate
              </span>
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-600">
            Ask Ayo
          </p>
          <h2 className="mt-1 text-3xl font-bold">
            Tell Ayo what you want to learn.
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Ayo can help you navigate HnC and point you toward learning
            categories and resources. Check the course provider's own page for
            the current syllabus, enrolment requirements and fees.
          </p>
          <Link
            href="/ai"
            className="mt-6 inline-flex rounded-full bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
          >
            Chat with Ayo →
          </Link>
        </section>

        <section className="mt-14">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-600">
              Learning pathways
            </p>
            <h2 className="mt-1 text-3xl font-bold">
              Explore skills you can build
            </h2>
            <p className="mt-2 max-w-3xl leading-7 text-slate-600">
              These are areas to explore, not a claim that HnC currently runs a
              course in every subject. Choose a skill that matches a practical
              goal, then compare the available learning options below.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm"
              >
                {category}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-600">
              HnC curriculum in development
            </p>
            <h2 className="mt-1 text-3xl font-bold">
              Courses being developed for HnC
            </h2>
            <p className="mt-2 max-w-3xl leading-7 text-slate-600">
              These are planned HnC learning projects. They are not open for
              enrolment yet, and no course fee, start date or certificate is
              being advertised at this stage.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {plannedCourses.map((course) => (
              <article
                key={course.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-700">
                  {course.tag}
                </span>
                <h3 className="mt-6 text-2xl font-bold">{course.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {course.description}
                </p>
                <p className="mt-6 inline-flex rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-500">
                  In development · Not open for enrolment
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] border border-sky-100 bg-sky-50 p-8 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
            A practical starting point
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            Turn learning into something you can use.
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-700">
            Completing lessons is only one part of learning. A small project
            helps you test what you understand, identify what you still need to
            practise and create evidence of your developing skill.
          </p>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-sky-100 bg-white p-6">
              <h3 className="text-lg font-bold">Before you enrol</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                <li>Read the syllabus and check that it matches your goal.</li>
                <li>Confirm prerequisites, course length and study format.</li>
                <li>Check whether access is free, paid or limited to a trial.</li>
                <li>Review certificate costs separately from course access.</li>
                <li>Check device, internet and regional availability needs.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-sky-100 bg-white p-6">
              <h3 className="text-lg font-bold">A simple four-week study plan</h3>
              <ol className="mt-4 space-y-4">
                {learningPlan.map((item) => (
                  <li key={item.week}>
                    <p className="text-xs font-bold uppercase tracking-wide text-sky-700">
                      {item.week}
                    </p>
                    <p className="mt-1 font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold">Understand free learning</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            Some education platforms allow learners to access course materials
            without paying, while graded work, certificates, subscriptions or
            other features may cost extra. The terms differ by provider and by
            individual course. HnC does not set those prices or control access.
          </p>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">
            Before registering, read the provider's current course page and
            payment terms. Do not assume that a course is free simply because
            the platform offers some free learning options.
          </p>
        </section>

        <section className="mt-14">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-600">
              Independent provider directories
            </p>
            <h2 className="mt-1 text-3xl font-bold">
              Browse learning catalogues
            </h2>
            <p className="mt-2 max-w-3xl leading-7 text-slate-600">
              The links below open provider catalogues, not a guarantee of a
              particular course. Search within each provider for the subject
              you need and confirm the course details before enrolling.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeLearningCourses.map((course) => {
              const provider = learningPartners.find(
                (partner) => partner.id === course.providerId
              );
              const destination =
                provider?.affiliateUrl ||
                course.officialUrl ||
                provider?.officialUrl;

              return (
                <article
                  key={course.id}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-600">
                      {provider?.name || "Education provider"}
                    </span>
                    <span className="text-xs font-semibold text-sky-700">
                      {course.category}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{course.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {course.description}
                  </p>
                  <div className="mt-5 space-y-2">
                    <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm">
                      <strong>Access:</strong> {course.learningType}
                    </p>
                    <p className="rounded-xl bg-slate-50 px-4 py-3 text-sm">
                      <strong>Certificate:</strong> {course.certificateNote}
                    </p>
                  </div>
                  {destination ? (
                    <a
                      href={destination}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                    >
                      Browse {provider?.name || "provider"} catalogue ↗
                    </a>
                  ) : (
                    <p className="mt-6 text-sm text-slate-500">
                      Provider link currently unavailable.
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
          <h2 className="text-xl font-bold">How to make progress</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-4">
            <div>
              <div className="text-2xl">1️⃣</div>
              <h3 className="mt-2 font-bold">Choose</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Define one skill and the reason you want to learn it.
              </p>
            </div>
            <div>
              <div className="text-2xl">2️⃣</div>
              <h3 className="mt-2 font-bold">Compare</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Check course content, teaching format, cost and requirements.
              </p>
            </div>
            <div>
              <div className="text-2xl">3️⃣</div>
              <h3 className="mt-2 font-bold">Practise</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Apply each new idea to a small, real or sample project.
              </p>
            </div>
            <div>
              <div className="text-2xl">4️⃣</div>
              <h3 className="mt-2 font-bold">Reflect</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                Review your work, seek feedback and plan the next skill.
              </p>
            </div>
          </div>
        </section>

        <p className="mt-10 text-center text-xs leading-6 text-slate-500">
          HnC may earn commissions from qualifying actions through participating
          affiliate programmes. Where an affiliate link is used, this does not
          change the provider's course content or terms. Affiliate availability,
          commissions, course pricing and certificate conditions can change.
          HnC does not control third-party education providers.
        </p>
      </div>
    </main>
  );
}
