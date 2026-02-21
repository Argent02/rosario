import RevealOnScroll from "./RevealOnScroll";

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-warm-gray/30">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="font-serif text-2xl font-bold text-gold mb-4">
                Rosario&apos;s
              </h3>
              <p className="text-cream/50 leading-relaxed">
                Modern Italian kitchen, downtown. House-made everything, serious
                wine list, zero pretense.
              </p>
            </div>

            <div>
              <h4 className="text-cream text-sm uppercase tracking-wider font-semibold mb-4">
                Quick Links
              </h4>
              <div className="space-y-3">
                {["About", "Menu", "Testimonials", "Visit", "Contact"].map(
                  (link) => (
                    <a
                      key={link}
                      href={`#${link.toLowerCase()}`}
                      className="block text-cream/50 hover:text-gold transition-colors"
                    >
                      {link}
                    </a>
                  )
                )}
              </div>
            </div>

            <div>
              <h4 className="text-cream text-sm uppercase tracking-wider font-semibold mb-4">
                Connect
              </h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-10 h-10 border border-warm-gray rounded-sm flex items-center justify-center hover:border-gold hover:text-gold text-cream/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="TikTok"
                  className="w-10 h-10 border border-warm-gray rounded-sm flex items-center justify-center hover:border-gold hover:text-gold text-cream/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48v-7.15a8.16 8.16 0 005.58 2.2V11.3a4.85 4.85 0 01-3.77-1.85V6.69h3.77z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Google"
                  className="w-10 h-10 border border-warm-gray rounded-sm flex items-center justify-center hover:border-gold hover:text-gold text-cream/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 transition-colors"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <div className="pt-8 border-t border-warm-gray/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/40 text-sm">
            &copy; {new Date().getFullYear()} Rosario&apos;s. All rights
            reserved.
          </p>
          <p className="text-cream/25 text-sm">
            Website by{" "}
            <span className="text-gold/50">Argent Okeke</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
