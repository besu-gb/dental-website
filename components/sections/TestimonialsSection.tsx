"use client";
import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jessica Thompson",
    role: "Marketing Director",
    avatar: "JT",
    avatarBg: "#00C9A7",
    rating: 5,
    text: "I came in terrified of dentists after years of bad experiences. Dr. Mitchell completely changed my perspective. The team was so gentle, the technology was amazing, and my teeth have never looked better. I actually look forward to my appointments now!",
    service: "Invisalign + Whitening",
    result: "12 shades brighter",
  },
  {
    name: "Marcus Rodriguez",
    role: "Restaurant Owner",
    avatar: "MR",
    avatarBg: "#4A90E2",
    rating: 5,
    text: "Lost a tooth in an accident and was devastated. PearlSmile gave me a dental implant that looks and feels 100% natural. Nobody can tell the difference — not even me. The whole process was way less painful than I expected. Worth every penny.",
    service: "Dental Implant",
    result: "Permanent natural result",
  },
  {
    name: "Aisha Okonkwo",
    role: "Software Engineer",
    avatar: "AO",
    avatarBg: "#9B59B6",
    rating: 5,
    text: "Finally got the veneers I'd dreamed about for years. The before and after is absolutely stunning. Dr. Mitchell spent so much time making sure they were exactly right for my face shape. I cry happy tears every time I look in the mirror.",
    service: "Porcelain Veneers",
    result: "Complete smile transformation",
  },
  {
    name: "David Chen",
    role: "Financial Advisor",
    avatar: "DC",
    avatarBg: "#E74C3C",
    rating: 5,
    text: "As a professional who meets clients daily, my smile is my first impression. PearlSmile's whitening and cleaning routine has made me so much more confident in meetings. Clients actually comment on my smile. Best investment I've ever made.",
    service: "Professional Whitening",
    result: "8 shades whiter",
  },
  {
    name: "Sarah Kim",
    role: "Teacher",
    avatar: "SK",
    avatarBg: "#2ECC71",
    rating: 5,
    text: "Brought my whole family here — my kids (7 and 10) and my husband. The pediatric approach is exceptional. My anxious daughter now actually asks when her next dentist appointment is. The team is a miracle. We're customers for life.",
    service: "Family Dental Care",
    result: "Whole family covered",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActive(index);
      setIsAnimating(false);
    }, 200);
  };

  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((active + 1) % testimonials.length);

  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [active]);

  const t = testimonials[active];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C9A7]/10 border border-[#00C9A7]/20 text-[#00C9A7] text-sm font-medium mb-4">
            <Star size={14} fill="currentColor" /> Real Stories
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-[#0A1628]">
            Lives Changed by <span className="text-gradient">Better Smiles</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main testimonial card */}
          <div
            className="relative rounded-3xl bg-[#0A1628] p-8 md:p-12 overflow-hidden"
            style={{ opacity: isAnimating ? 0 : 1, transform: isAnimating ? "translateY(10px)" : "translateY(0)", transition: "opacity 0.2s, transform 0.2s" }}
          >
            {/* Bg decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00C9A7]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl" />

            {/* Quote icon */}
            <Quote className="absolute top-8 right-8 text-[#00C9A7]/20 w-16 h-16" />

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#FFD700" className="text-[#FFD700]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/80 text-lg md:text-xl leading-relaxed font-display italic mb-8">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author + service */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ background: t.avatarBg }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{t.name}</p>
                    <p className="text-white/40 text-sm">{t.role}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="px-3 py-1.5 rounded-full bg-[#00C9A7]/15 border border-[#00C9A7]/20 text-[#00C9A7] text-xs font-medium">
                    {t.service}
                  </div>
                  <div className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs">
                    ✓ {t.result}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-[#00C9A7]" : "w-2 bg-gray-200 hover:bg-gray-300"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#00C9A7] hover:text-[#00C9A7] transition-all"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-[#00C9A7] flex items-center justify-center text-[#0A1628] hover:bg-[#00E5C0] transition-all"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Mini testimonial grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-12">
          {testimonials.map((t, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                i === active
                  ? "border-[#00C9A7] bg-[#00C9A7]/5"
                  : "border-gray-100 hover:border-gray-200 bg-white"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: t.avatarBg }}>
                  {t.avatar}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#0A1628] truncate">{t.name.split(" ")[0]}</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => <Star key={j} size={10} fill="#FFD700" className="text-[#FFD700]" />)}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
