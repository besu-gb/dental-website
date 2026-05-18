import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 5000, suffix: "+", label: "Happy Patients", sub: "And counting every day" },
  { value: 98, suffix: "%", label: "Satisfaction Rate", sub: "From verified reviews" },
  { value: 15, suffix: " yrs", label: "Of Excellence", sub: "Trusted since 2009" },
  { value: 50, suffix: "+", label: "Awards Won", sub: "Regional & national" },
];

const marqueeItems = [
  "Teeth Whitening", "Dental Implants", "Invisalign", "Veneers", "Crowns & Bridges",
  "Emergency Care", "Pediatric Dentistry", "Root Canal", "Oral Surgery", "Gum Disease",
  "Cosmetic Bonding", "Sleep Apnea", "TMJ Treatment", "Wisdom Teeth",
];

export default function StatsSection() {
  return (
    <section className="bg-[#0A1628] relative overflow-hidden py-24">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00C9A7]/8 rounded-full blur-3xl pointer-events-none" />

      {/* Marquee */}
      <div className="overflow-hidden mb-16">
        <div className="flex gap-6 animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-5 py-3 rounded-full border border-white/10 text-white/40 text-sm font-medium flex-shrink-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C9A7]" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Stats grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="relative inline-block">
                <div className="font-display text-5xl md:text-6xl lg:text-7xl font-black text-gradient leading-none">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="absolute -inset-4 bg-[#00C9A7]/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-white font-semibold text-lg mt-3">{stat.label}</p>
              <p className="text-white/30 text-sm mt-1">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Divider quote */}
        <div className="mt-20 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/5" />
          </div>
          <div className="relative flex justify-center">
            <div className="px-8 py-5 glass rounded-2xl border border-white/10 max-w-2xl text-center">
              <p className="text-white/60 text-lg italic font-display">
                &ldquo;The best investment you can make is in a smile that opens every door.&rdquo;
              </p>
              <p className="text-[#00C9A7] text-sm mt-2 font-medium">— Dr. Sarah Mitchell, Lead Dentist</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full fill-white">
          <path d="M0 30 C360 60 720 0 1080 30 C1260 45 1380 38 1440 30 L1440 60 L0 60 Z" />
        </svg>
      </div>
    </section>
  );
}
