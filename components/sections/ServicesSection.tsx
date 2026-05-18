"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    icon: "✨",
    title: "Teeth Whitening",
    desc: "Brighten your smile by up to 8 shades in a single visit with our professional in-office whitening system.",
    price: "From $299",
    tag: "Most Popular",
    tagColor: "#FFD700",
    features: ["1-hour treatment", "8 shades brighter", "Lasting results"],
    color: "#00C9A7",
  },
  {
    icon: "🔲",
    title: "Dental Implants",
    desc: "Permanent tooth replacement that looks, feels, and functions just like your natural teeth.",
    price: "From $1,299",
    tag: "Life-Changing",
    tagColor: "#00C9A7",
    features: ["Permanent solution", "Natural look & feel", "30-year lifespan"],
    color: "#4A90E2",
  },
  {
    icon: "😁",
    title: "Invisalign",
    desc: "Straighten your teeth discreetly with virtually invisible aligners tailored to your smile.",
    price: "From $3,500",
    tag: "Adults Love It",
    tagColor: "#9B59B6",
    features: ["Nearly invisible", "Removable", "Comfortable"],
    color: "#9B59B6",
  },
  {
    icon: "💎",
    title: "Porcelain Veneers",
    desc: "Ultra-thin porcelain shells that transform chipped, stained, or misshapen teeth instantly.",
    price: "From $899/tooth",
    tag: "Celebrity Choice",
    tagColor: "#FF6B6B",
    features: ["Natural appearance", "Stain resistant", "Custom-crafted"],
    color: "#FF6B6B",
  },
  {
    icon: "🛡️",
    title: "General Dentistry",
    desc: "Comprehensive preventive care to keep your teeth strong and healthy for a lifetime.",
    price: "From $89",
    tag: "Start Here",
    tagColor: "#2ECC71",
    features: ["Full exam & X-rays", "Professional cleaning", "Personalized plan"],
    color: "#2ECC71",
  },
  {
    icon: "🚨",
    title: "Emergency Care",
    desc: "Same-day emergency appointments when you need us most. We are here 24/7 for urgent dental pain.",
    price: "Same Day",
    tag: "24/7 Available",
    tagColor: "#E74C3C",
    features: ["Immediate relief", "Weekend slots", "Same-day care"],
    color: "#E74C3C",
  },
];

export default function ServicesSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle, #00C9A7 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C9A7]/10 border border-[#00C9A7]/20 text-[#00C9A7] text-sm font-medium mb-4">
            <span>🦷</span> Our Services
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-[#0A1628] mb-4">
            Everything Your Smile <span className="text-gradient">Deserves</span>
          </h2>
          <p className="text-[#718096] text-lg max-w-2xl mx-auto">
            From routine checkups to complete smile makeovers — we have every service you need under one roof.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="relative group rounded-2xl border border-gray-100 bg-white p-7 hover-lift cursor-pointer overflow-hidden"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                boxShadow: hovered === i ? `0 20px 60px ${service.color}25` : "0 4px 24px rgba(0,0,0,0.06)",
                borderColor: hovered === i ? `${service.color}40` : "rgb(243 244 246)",
                transition: "all 0.3s ease",
              }}
            >
              {/* Tag */}
              <div
                className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-bold text-white"
                style={{ background: service.tagColor }}
              >
                {service.tag}
              </div>

              {/* Background color on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: `linear-gradient(135deg, ${service.color}08 0%, transparent 60%)` }}
              />

              {/* Icon */}
              <div
                className="relative w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
              >
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-bold text-[#0A1628] mb-2 relative z-10">{service.title}</h3>
              <p className="text-[#718096] text-sm leading-relaxed mb-4 relative z-10">{service.desc}</p>

              {/* Features */}
              <ul className="space-y-1.5 mb-5 relative z-10">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-[#4A5568]">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: service.color }} />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Footer */}
              <div className="flex items-center justify-between relative z-10">
                <span className="font-bold text-[#0A1628] text-lg">{service.price}</span>
                <Link
                  href="/book"
                  className="flex items-center gap-1.5 text-sm font-semibold transition-all duration-300"
                  style={{ color: service.color }}
                >
                  Book Now
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-[#718096] mb-4">Not sure which service is right for you?</p>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 bg-[#0A1628] text-white font-semibold px-8 py-4 rounded-2xl hover:bg-[#132440] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Get a Free Consultation
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
