const footerLinks = {
  Product: [
    { label: "How It Works", href: "#features" },
    { label: "Integrations", href: "#integrations" },
    { label: "Pricing", href: "#contact" },
  ],
  Company: [
    { label: "About", href: "#problem" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
                M
              </div>
              <span className="text-lg font-bold tracking-tight text-gray-900">
                MVE Global
              </span>
            </a>
            <p className="mt-4 max-w-sm leading-relaxed text-gray-500">
              AI-powered receptionists that ensure your business never misses
              another call. Available 24/7, integrated with your tools.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-sm font-semibold text-gray-900">{title}</p>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-500 transition-colors hover:text-gray-900"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 border-t border-gray-100 pt-8 sm:flex-row sm:justify-between">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} MVE Global. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-400 transition-colors hover:text-gray-600">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-400 transition-colors hover:text-gray-600">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
