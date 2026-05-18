"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Star, ArrowRight, Play, CheckCircle2 } from "lucide-react";

const badges = [
  { icon: "🏆", text: "Best Dental Clinic 2024" },
  { icon: "⭐", text: "500+ 5-Star Reviews" },
  { icon: "🦷", text: "5,000+ Happy Patients" },
];

const floatingCards = [
  { label: "Treatment Complete", sub: "Teeth Whitening", icon: "✨", color: "#00C9A7", delay: "0s" },
  { label: "Next Appointment", sub: "Tomorrow 10:00 AM", icon: "📅", color: "#FFD700", delay: "1.5s" },
  { label: "Patient Rating", sub: "★★★★★ 5.0", icon: "💎", color: "#FF6B6B", delay: "3s" },
];

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      });
    };
    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen mesh-gradient-dark flex items-center overflow-hidden">
      {/* Animated blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#00C9A7]/10 animate-blob rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/10 animate-blob-delay rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-[#FF6B6B]/5 animate-blob-delay-2 rounded-full blur-3xl pointer-events-none" />

      {/* Parallax grid dots */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(0,201,167,0.4) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`,
          transition: "transform 0.5s ease-out",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          {/* Social proof badges */}
          <div className="flex flex-wrap gap-2 mb-8">
            {badges.map((badge, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-[#00C9A7]/20 text-xs text-white/70"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span>{badge.icon}</span>
                <span>{badge.text}</span>
              </div>
            ))}
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6">
            Your Dream
            <span className="block text-gradient">Smile Starts</span>
            <span className="block">Here.</span>
          </h1>

          <p className="text-white/50 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
            Experience world-class dental care that transforms not just your smile — but your confidence, your health, and your life.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-4 mb-10">
            {["Pain-free procedures", "Same-day appointments", "0% financing"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/60 text-sm">
                <CheckCircle2 size={16} className="text-[#00C9A7]" />
                {item}
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/book"
              className="group bg-[#00C9A7] text-[#0A1628] font-bold px-8 py-4 rounded-2xl text-lg hover:bg-[#00E5C0] transition-all duration-300 hover:shadow-[0_0_50px_rgba(0,201,167,0.5)] hover:-translate-y-1 flex items-center gap-3"
            >
              Book Free Consultation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="group flex items-center gap-3 text-white/70 hover:text-white transition-colors px-6 py-4">
              <div className="w-12 h-12 rounded-full border-2 border-white/20 group-hover:border-[#00C9A7] flex items-center justify-center transition-colors animate-pulse-mint">
                <Play size={16} fill="currentColor" />
              </div>
              <span className="font-medium">Watch Our Story</span>
            </button>
          </div>

          {/* Rating bar */}
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-[#0A1628] flex items-center justify-center text-sm font-bold"
                  style={{ background: `hsl(${i * 40 + 160}, 60%, 55%)` }}
                >
                  {["J", "M", "A", "S", "R"][i - 1]}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#FFD700" className="text-[#FFD700]" />)}
                <span className="text-white/70 text-sm ml-1 font-semibold">4.9/5</span>
              </div>
              <p className="text-white/40 text-xs">From 500+ verified reviews</p>
            </div>
          </div>
        </div>

        {/* Right: Visual */}
        <div className="relative flex items-center justify-center">
          {/* Main visual card */}
          <div
            className="relative w-full max-w-md"
            style={{ transform: `rotateY(${mousePos.x * 8}deg) rotateX(${-mousePos.y * 8}deg)`, transition: "transform 0.3s ease-out" }}
          >
            {/* Big tooth illustration */}
            <div className="relative mx-auto w-64 h-72">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00C9A7] to-[#00A88C] rounded-[40%_60%_60%_40%/40%_40%_60%_60%] animate-blob shadow-[0_0_80px_rgba(0,201,167,0.4)]" />
              <div className="absolute inset-4 bg-white/10 rounded-[40%_60%_60%_40%/40%_40%_60%_60%] animate-blob-delay" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 100 120" className="w-32 h-40 fill-white/90">
                  <path d="M50 5 C30 5, 15 20, 15 38 C15 52, 20 62, 25 72 C30 85, 32 100, 40 105 C44 108, 48 106, 50 100 C52 106, 56 108, 60 105 C68 100, 70 85, 75 72 C80 62, 85 52, 85 38 C85 20, 70 5, 50 5 Z" />
                  <ellipse cx="35" cy="35" rx="6" ry="8" fill="rgba(0,201,167,0.4)" />
                  <ellipse cx="65" cy="35" rx="6" ry="8" fill="rgba(0,201,167,0.4)" />
                </svg>
              </div>
            </div>

            {/* Floating stat cards */}
            {floatingCards.map((card, i) => (
              <div
                key={i}
                className="absolute glass border border-white/10 rounded-2xl p-3 flex items-center gap-3 animate-float shadow-xl"
                style={{
                  top: `${[10, 55, 80][i]}%`,
                  left: i % 2 === 0 ? "-20%" : "auto",
                  right: i % 2 === 1 ? "-15%" : "auto",
                  animationDelay: card.delay,
                  minWidth: "170px",
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `${card.color}20`, border: `1px solid ${card.color}40` }}
                >
                  {card.icon}
                </div>
                <div>
                  <p className="text-white text-xs font-semibold">{card.label}</p>
                  <p className="text-white/40 text-xs">{card.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full fill-[#FFF8F0]">
          <path d="M0 40 C360 80 720 0 1080 40 C1260 60 1380 50 1440 40 L1440 80 L0 80 Z" />
        </svg>
      </div>
    </section>
  );
}
