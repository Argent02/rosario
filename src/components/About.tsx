import RevealOnScroll from "./RevealOnScroll";

export default function About() {
  return (
    <section id="about" aria-label="About Rosario's" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <RevealOnScroll>
              <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">
                The Vibe
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-8 leading-tight">
                Italian Food,
                <br />
                No Pretense
              </h2>
            </RevealOnScroll>

            <RevealOnScroll delay={150}>
              <div className="space-y-6 text-cream/70 leading-relaxed">
                <p>
                  Rosario&apos;s started with a simple idea: take real Italian
                  cooking — the kind that actually matters — and put it in a space
                  you&apos;d actually want to spend your night in. No white
                  tablecloths. No stiff service. Just incredible food and the right
                  energy.
                </p>
                <p>
                  Everything is made in-house. The pasta, the sauces, the bread,
                  the desserts. We source obsessively and cook with intention.
                  Every plate that leaves our kitchen is something we&apos;d order
                  ourselves.
                </p>
                <p>
                  Come for dinner. Stay for the vibe. You&apos;ll get it when
                  you&apos;re here.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <div className="mt-10 flex gap-12">
                <div>
                  <p className="font-serif text-3xl font-bold text-gold">100%</p>
                  <p className="text-cream/50 text-sm uppercase tracking-wider mt-1">
                    Made In-House
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-gold">200+</p>
                  <p className="text-cream/50 text-sm uppercase tracking-wider mt-1">
                    Wines
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-gold">4.8</p>
                  <p className="text-cream/50 text-sm uppercase tracking-wider mt-1">
                    Rating
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <RevealOnScroll direction="right" delay={200}>
            <div className="relative">
              <div className="aspect-[4/5] bg-warm-gray rounded-sm overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full border-2 border-gold/30 flex items-center justify-center">
                      <span className="font-serif text-3xl text-gold">R</span>
                    </div>
                    <p className="text-cream/30 text-sm uppercase tracking-widest">
                      Client Photo Here
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/20 rounded-sm -z-10" />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
