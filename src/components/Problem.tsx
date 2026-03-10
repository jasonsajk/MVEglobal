import { useReveal } from "../hooks/useReveal";

const painPoints = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    stat: "80%",
    title: "Won't Leave a Voicemail",
    description: "Most callers hang up when they reach voicemail and call your competitor instead.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    stat: "$75K+",
    title: "Lost Revenue Per Year",
    description: "Missed calls directly translate to missed revenue — every single one is a potential sale.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    stat: "67%",
    title: "Cite Poor Communication",
    description: "Two-thirds of customers who leave cite lack of responsiveness as the primary reason.",
  },
];

export default function Problem() {
  const ref = useReveal();

  return (
    <section id="problem" className="bg-gray-50 px-6 py-24 lg:px-8 lg:py-32">
      <div ref={ref} className="reveal mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            The Problem
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Every Missed Call Is a
            <span className="text-gradient"> Lost Customer</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-500">
            After 5 PM, your phone stops ringing — but your customers don't stop
            calling. Every unanswered call is revenue walking straight to your
            competitor.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-3">
          {painPoints.map((point) => (
            <div
              key={point.stat}
              className="relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
                {point.icon}
              </div>
              <p className="text-4xl font-extrabold tracking-tight text-gray-900">
                {point.stat}
              </p>
              <p className="mt-1 text-lg font-semibold text-gray-900">
                {point.title}
              </p>
              <p className="mt-2 leading-relaxed text-gray-500">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
