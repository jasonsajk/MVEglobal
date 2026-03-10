import { useReveal } from "../hooks/useReveal";

const integrations = [
  {
    name: "Salesforce",
    color: "bg-blue-50 text-blue-600",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10.05 7.56c.59-.66 1.42-1.07 2.35-1.07 1.2 0 2.24.67 2.79 1.65.49-.21 1.02-.33 1.58-.33 2.25 0 4.07 1.83 4.07 4.08s-1.82 4.08-4.07 4.08c-.29 0-.57-.03-.84-.09a3.06 3.06 0 01-2.65 1.53c-.4 0-.78-.08-1.13-.22a3.56 3.56 0 01-3.15 1.92 3.56 3.56 0 01-3.29-2.19 3.08 3.08 0 01-.47.04c-1.95 0-3.53-1.58-3.53-3.54 0-1.3.7-2.44 1.74-3.06a3.15 3.15 0 01-.12-.85c0-1.92 1.55-3.47 3.46-3.47 1.1 0 2.07.51 2.71 1.3l.55.12z" />
      </svg>
    ),
  },
  {
    name: "HubSpot",
    color: "bg-orange-50 text-orange-600",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.1 9.2V6.8c.7-.3 1.2-1 1.2-1.8 0-1.1-.9-2-2-2s-2 .9-2 2c0 .8.5 1.5 1.2 1.8v2.4c-.9.2-1.7.6-2.3 1.2L7.5 6.5c.1-.2.1-.5.1-.7 0-1.2-1-2.2-2.2-2.2S3.2 4.6 3.2 5.8s1 2.2 2.2 2.2c.4 0 .7-.1 1-.3l5.6 3.9c-.4.7-.6 1.5-.6 2.4 0 .9.2 1.7.6 2.4l-1.7 1.7c-.2-.1-.4-.1-.7-.1-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2c0-.3 0-.5-.1-.7l1.7-1.7c.9.7 2 1.1 3.1 1.1 2.9 0 5.3-2.4 5.3-5.3.1-2.6-1.8-4.8-4.5-5.2zm-.8 8.5c-1.8 0-3.2-1.4-3.2-3.2s1.4-3.2 3.2-3.2 3.2 1.4 3.2 3.2-1.4 3.2-3.2 3.2z" />
      </svg>
    ),
  },
  {
    name: "Google Sheets",
    color: "bg-green-50 text-green-600",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 11H5v2h14v-2zm0 4H5v2h14v-2zm0-8H5v2h14V7zM3 5v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2z" />
      </svg>
    ),
  },
  {
    name: "Calendly",
    color: "bg-blue-50 text-blue-600",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zm-7 5h5v5h-5v-5z" />
      </svg>
    ),
  },
  {
    name: "Zoho CRM",
    color: "bg-red-50 text-red-600",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
      </svg>
    ),
  },
  {
    name: "Slack",
    color: "bg-purple-50 text-purple-600",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 15a2 2 0 01-2 2 2 2 0 01-2-2 2 2 0 012-2h2v2zm1 0a2 2 0 012-2 2 2 0 012 2v5a2 2 0 01-2 2 2 2 0 01-2-2v-5zm2-8a2 2 0 01-2-2 2 2 0 012-2 2 2 0 012 2v2H9zm0 1a2 2 0 012 2 2 2 0 01-2 2H4a2 2 0 01-2-2 2 2 0 012-2h5zm8 2a2 2 0 012-2 2 2 0 012 2 2 2 0 01-2 2h-2v-2zm-1 0a2 2 0 01-2 2 2 2 0 01-2-2V5a2 2 0 012-2 2 2 0 012 2v5zm-2 8a2 2 0 012 2 2 2 0 01-2 2 2 2 0 01-2-2v-2h2zm0-1a2 2 0 01-2-2 2 2 0 012-2h5a2 2 0 012 2 2 2 0 01-2 2h-5z" />
      </svg>
    ),
  },
  {
    name: "Zapier",
    color: "bg-orange-50 text-orange-600",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    name: "Microsoft Teams",
    color: "bg-indigo-50 text-indigo-600",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.35 8.04C19.13 5.79 17.27 4 15 4c-1.35 0-2.53.64-3.29 1.63A5.98 5.98 0 008 4c-3.31 0-6 2.69-6 6 0 .19.01.37.03.55A4 4 0 004 18h15a4 4 0 00.35-7.96z" />
      </svg>
    ),
  },
];

export default function Integrations() {
  const ref = useReveal();

  return (
    <section id="integrations" className="bg-gray-50 px-6 py-24 lg:px-8 lg:py-32">
      <div ref={ref} className="reveal mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            Integrations
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Works With the Tools
            <span className="text-gradient"> You Already Use</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-500">
            Seamlessly connects to your CRM, calendar, spreadsheets, and
            communication tools. Zero migration, zero hassle.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {integrations.map((item) => (
            <div
              key={item.name}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-gray-300"
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color} transition-transform group-hover:scale-110`}>
                {item.icon}
              </div>
              <span className="text-sm font-semibold text-gray-700">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400">
            ...and hundreds more via custom integrations and APIs
          </p>
          <a
            href="#contact"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            Don't see your tool? Let's talk
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
