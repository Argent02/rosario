import ScrollIndicator from "./ScrollIndicator";
import RevealOnScroll from "./RevealOnScroll";

export default function Hero() {
  return (
    <section
      aria-label="Welcome to Rosario's"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-warm-gray/40 to-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.15)_0%,_transparent_70%)]" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <RevealOnScroll delay={0} direction="none">
          <p className="text-gold uppercase tracking-[0.3em] text-sm mb-6">
            Italian. Elevated. Downtown.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={150}>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold text-cream mb-6 leading-tight">
            Rosario&apos;s
          </h1>
        </RevealOnScroll>

        <RevealOnScroll delay={300} direction="none">
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="h-px w-12 bg-gold/50" />
            <p className="text-gold/80 uppercase tracking-[0.25em] text-sm">
              Modern Italian Kitchen
            </p>
            <span className="h-px w-12 bg-gold/50" />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={450}>
          <p className="text-cream/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            We don&apos;t do ordinary. House-made pastas, prime cuts, and a wine
            list that hits different — all in one of the best rooms downtown.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={600}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#menu"
              className="px-8 py-4 bg-gold text-dark font-semibold uppercase tracking-wider text-sm rounded-sm hover:bg-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors duration-300"
            >
              See the Menu
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-gold/50 text-gold font-semibold uppercase tracking-wider text-sm rounded-sm hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-dark transition-colors duration-300"
            >
              Get a Table
            </a>
          </div>
        </RevealOnScroll>
      </div>

      <ScrollIndicator />
    </section>
  );
}
