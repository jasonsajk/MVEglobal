import { useReveal } from "../hooks/useReveal";

const steps = [
  {
    number: "01",
    title: "Connect",
    description:
      "Integrate with your existing phone system, CRM, and calendar in minutes. We support all major platforms — no complicated setup, no IT team required.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    color: "bg-blue-50 text-blue-600",
  },
  {
    number: "02",
    title: "Customize",
    description:
      "Train your AI receptionist with your business details, FAQs, pricing, and preferred tone. It learns your brand and sounds just like part of your team.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: "bg-violet-50 text-violet-600",
  },
  {
    number: "03",
    title: "Relax",
    description:
      "Your AI receptionist handles inbound calls, answers questions, books appointments, and sends follow-ups — 24 hours a day, 7 days a week.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "bg-emerald-50 text-emerald-600",
  },
];

const benefits = [
  "Answers calls in under 2 seconds",
  "Speaks naturally — callers can't tell it's AI",
  "Handles multiple calls simultaneously",
  "Sends instant call summaries to your inbox",
  "Books directly into your calendar",
  "Escalates urgent calls to your mobile",
];

export default function Features() {
  const ref = useReveal();

  return (
    <section id="features" className="px-6 py-24 lg:px-8 lg:py-32">
      <div ref={ref} className="reveal mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            How It Works
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Up and Running in
            <span className="text-gradient"> Minutes</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-500">
            Three simple steps to ensure you never miss another customer call.
            No contracts, no complicated setup.
          </p>
        </div>

        {/* Steps */}
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="absolute right-0 top-16 hidden h-px w-8 translate-x-full bg-gray-200 lg:block" />
              )}
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-md">
                <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${step.color}`}>
                  {step.icon}
                </div>
                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Step {step.number}
                </p>
                <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-gray-500">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits grid */}
        <div className="mx-auto mt-20 max-w-4xl rounded-2xl bg-gray-50 p-8 sm:p-12">
          <h3 className="mb-8 text-center text-xl font-bold text-gray-900">
            What Your AI Receptionist Can Do
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <svg className="h-5 w-5 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
