import { useReveal } from "../hooks/useReveal";

const testimonials = [
  {
    quote:
      "We were losing 30+ calls a week after hours. Since switching to MVE Global, every single one gets answered. Our bookings are up 40% and we haven't had to hire additional staff.",
    name: "Sarah Mitchell",
    role: "Owner",
    company: "Mitchell Dental Group",
    initials: "SM",
    color: "bg-blue-100 text-blue-700",
  },
  {
    quote:
      "The AI receptionist sounds so natural that our clients don't even realize it's not a person. It handles complex legal intake questions perfectly. It's been a game-changer for our firm.",
    name: "David Chen",
    role: "Managing Partner",
    company: "Chen & Associates Law",
    initials: "DC",
    color: "bg-violet-100 text-violet-700",
  },
  {
    quote:
      "Setup took 15 minutes and it integrated with our Google Sheets and Calendly instantly. Best ROI on any tool we've purchased this year — paid for itself in the first week.",
    name: "Jessica Torres",
    role: "Operations Manager",
    company: "Apex Plumbing",
    initials: "JT",
    color: "bg-emerald-100 text-emerald-700",
  },
];

export default function Testimonials() {
  const ref = useReveal();

  return (
    <section id="testimonials" className="px-6 py-24 lg:px-8 lg:py-32">
      <div ref={ref} className="reveal mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            Testimonials
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Trusted by Growing
            <span className="text-gradient"> Businesses</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-500">
            See why hundreds of businesses rely on MVE Global to handle their
            after-hours calls.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-8 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Stars */}
              <div>
                <div className="mb-5 flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="leading-relaxed text-gray-600">
                  "{t.quote}"
                </p>
              </div>

              {/* Author */}
              <div className="mt-8 flex items-center gap-4 border-t border-gray-100 pt-6">
                <div className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${t.color}`}>
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
