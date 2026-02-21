import RevealOnScroll from "./RevealOnScroll";

const testimonials = [
  {
    name: "Aisha T.",
    text: "This is our go-to spot. The cacio e pepe is insane — literally three ingredients and somehow it's the best pasta I've ever had. The vibe is perfect too, dark and moody without trying too hard.",
    rating: 5,
    highlight: "Cacio e Pepe",
  },
  {
    name: "Marcus D.",
    text: "Took a date here and the burrata alone sealed the deal. The whole experience just flows — great drinks, incredible food, and the staff actually gets it. We've been back four times since.",
    rating: 5,
    highlight: "Burrata e Prosciutto",
  },
  {
    name: "Priya K.",
    text: "Finally a nice Italian spot that doesn't feel like you need to whisper. The Fiorentina is unreal, the wine list is deep, and the music is actually good. This place understands the assignment.",
    rating: 5,
    highlight: "Bistecca Fiorentina",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1 mb-4" aria-label={`${count} out of 5 stars`} role="img">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-gold"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" aria-label="Customer testimonials" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">
              Word of Mouth
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream">
              Don&apos;t Take Our Word For It
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={t.name} delay={i * 150}>
              <div className="p-8 bg-dark-lighter border border-warm-gray/50 rounded-sm hover:border-gold/30 transition-colors duration-300 h-full flex flex-col">
                <Stars count={t.rating} />
                <p className="text-cream/70 leading-relaxed mb-4 italic flex-1">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="pt-4 border-t border-warm-gray/30 flex items-center justify-between">
                  <p className="text-gold font-semibold text-sm uppercase tracking-wider">
                    {t.name}
                  </p>
                  <p className="text-cream/30 text-xs">
                    re: {t.highlight}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
