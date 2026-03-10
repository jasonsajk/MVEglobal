export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-purple-500/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="animate-fade-in-up mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-softer px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium text-accent">AI-Powered Receptionists</span>
          </div>

          <h1
            className="animate-fade-in-up text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "0.1s" }}
          >
            Never Miss
            <span className="text-gradient"> Another Call</span>
          </h1>

          <p
            className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-500 sm:text-xl"
            style={{ animationDelay: "0.2s" }}
          >
            Your AI receptionist answers every call after hours, books
            appointments, and handles customer questions — so you never
            lose business again.
          </p>

          <div
            className="animate-fade-in-up mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30"
            >
              Book a Free Demo
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-4 text-base font-semibold text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-50"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="animate-fade-in-up mx-auto mt-20 grid max-w-4xl grid-cols-1 divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl shadow-gray-900/5 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          style={{ animationDelay: "0.45s" }}
        >
          {[
            { value: "10,000+", label: "Calls Handled Monthly" },
            { value: "98%", label: "Customer Satisfaction" },
            { value: "24/7", label: "Always Available" },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-5 text-center">
              <p className="text-2xl font-bold text-gray-900 lg:text-3xl">{stat.value}</p>
              <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
