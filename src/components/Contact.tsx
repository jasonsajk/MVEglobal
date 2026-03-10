import { useReveal } from "../hooks/useReveal";

export default function Contact() {
  const ref = useReveal();

  return (
    <section id="contact" className="bg-gray-50 px-6 py-24 lg:px-8 lg:py-32">
      <div ref={ref} className="reveal mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            Get In Touch
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Ready to Never
            <span className="text-gradient"> Miss a Call?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-500">
            Reach out today and see how an AI receptionist can transform your
            business. We'd love to hear from you.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-2">
          {/* Phone */}
          <a
            href="tel:+17329151970"
            className="group flex items-center gap-5 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:border-accent/30 hover:shadow-md"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Call Us</p>
              <p className="mt-1 text-xl font-bold text-gray-900">(732) 915-1970</p>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:mvegloballlc@gmail.com"
            className="group flex items-center gap-5 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:border-accent/30 hover:shadow-md"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Email Us</p>
              <p className="mt-1 text-xl font-bold text-gray-900">mvegloballlc@gmail.com</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
