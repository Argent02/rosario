"use client";

import RevealOnScroll from "./RevealOnScroll";

const hours = [
  { day: "Monday", time: "Closed", days: [1] },
  { day: "Tuesday — Thursday", time: "5:00 PM — 10:00 PM", days: [2, 3, 4], open: 17, close: 22 },
  { day: "Friday — Saturday", time: "5:00 PM — 11:00 PM", days: [5, 6], open: 17, close: 23 },
  { day: "Sunday", time: "4:00 PM — 9:00 PM", days: [0], open: 16, close: 21 },
];

function getOpenStatus(): { isOpen: boolean; label: string } {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const currentHour = now.getHours() + now.getMinutes() / 60;

  for (const h of hours) {
    if (h.days.includes(dayOfWeek) && h.open !== undefined) {
      if (currentHour >= h.open && currentHour < h.close! - 0.5) {
        return { isOpen: true, label: "Open now" };
      }
      if (currentHour >= h.close! - 0.5 && currentHour < h.close!) {
        return { isOpen: true, label: "Closing soon" };
      }
    }
  }
  return { isOpen: false, label: "Closed now" };
}

const MAPS_QUERY = encodeURIComponent("247 West Main Street, DeKalb, IL 60115");
const MAPS_EMBED_URL = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || ""}&q=${MAPS_QUERY}`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export default function Hours() {
  const hasApiKey = !!process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
  const status = getOpenStatus();

  return (
    <section id="visit" aria-label="Hours and location" className="py-24 md:py-32 px-6 bg-dark-lighter">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <p className="text-gold uppercase tracking-[0.3em] text-sm mb-4">
              Visit Us
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">
              Hours & Location
            </h2>
            <div className="flex items-center justify-center gap-2 mt-3">
              <span
                className={`w-2 h-2 rounded-full ${
                  status.isOpen ? "bg-emerald-400 animate-pulse" : "bg-red-400"
                }`}
              />
              <span
                className={`text-sm uppercase tracking-wider ${
                  status.isOpen ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {status.label}
              </span>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-16">
          <RevealOnScroll delay={100}>
            <div>
              <h3 className="font-serif text-2xl text-cream mb-8">
                Hours of Operation
              </h3>
              <div className="space-y-4">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between items-center py-3 border-b border-warm-gray/50"
                  >
                    <span className="text-cream/70">{h.day}</span>
                    <span
                      className={
                        h.time === "Closed" ? "text-cream/30" : "text-gold"
                      }
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-cream/50 text-sm">
                * Kitchen closes 30 minutes before closing time.
                <br />
                Reservations recommended for parties of 6 or more.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={250} direction="right">
            <div>
              <h3 className="font-serif text-2xl text-cream mb-8">Find Us</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-gold text-sm uppercase tracking-wider mb-2">
                    Address
                  </p>
                  <p className="text-cream/70">247 West Main Street</p>
                  <p className="text-cream/70">Downtown, IL 60115</p>
                </div>
                <div>
                  <p className="text-gold text-sm uppercase tracking-wider mb-2">
                    Phone
                  </p>
                  <p className="text-cream/70">(815) 555-0187</p>
                </div>
                <div>
                  <p className="text-gold text-sm uppercase tracking-wider mb-2">
                    Email
                  </p>
                  <p className="text-cream/70">hello@rosarios.com</p>
                </div>
              </div>

              <div className="mt-8 aspect-video rounded-sm overflow-hidden border border-warm-gray">
                {hasApiKey ? (
                  <iframe
                    src={MAPS_EMBED_URL}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Rosario's location on Google Maps"
                  />
                ) : (
                  <a
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full h-full bg-warm-gray hover:bg-warm-gray/80 transition-colors group"
                  >
                    <div className="text-center">
                      <svg
                        className="w-8 h-8 mx-auto mb-2 text-gold/40 group-hover:text-gold/70 transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <p className="text-cream/40 text-sm uppercase tracking-widest group-hover:text-cream/60 transition-colors">
                        View on Google Maps
                      </p>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
