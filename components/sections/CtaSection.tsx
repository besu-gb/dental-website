import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="py-24 bg-[#0A1628] relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 mesh-gradient-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00C9A7]/10 rounded-full blur-3xl pointer-events-none animate-pulse-mint" />

      {/* Animated rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-[#00C9A7]/10 rounded-full animate-spin-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-[#00C9A7]/5 rounded-full" style={{ animation: "spin 30s linear infinite reverse" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C9A7]/15 border border-[#00C9A7]/20 text-[#00C9A7] text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-[#00C9A7] animate-pulse" />
          Limited spots this week
        </div>

        <h2 className="font-display text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
          Your Perfect Smile Is
          <span className="block text-gradient"> One Click Away</span>
        </h2>

        <p className="text-white/50 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
          Join thousands of patients who transformed their smile — and their confidence — at PearlSmile. Your free consultation awaits.
        </p>

        {/* Benefits list */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {["Free initial consultation", "Same-week appointments", "0% financing available", "Satisfaction guaranteed"].map((item) => (
            <div key={item} className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-white/60 text-sm">
              <span className="text-[#00C9A7]">✓</span> {item}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/book"
            className="group bg-[#00C9A7] text-[#0A1628] font-bold px-10 py-5 rounded-2xl text-lg hover:bg-[#00E5C0] transition-all duration-300 hover:shadow-[0_0_60px_rgba(0,201,167,0.5)] hover:-translate-y-1 flex items-center justify-center gap-3"
          >
            Book My Free Consultation
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="tel:+15551234567"
            className="group flex items-center justify-center gap-3 border border-white/20 text-white font-semibold px-10 py-5 rounded-2xl text-lg hover:border-[#00C9A7] hover:text-[#00C9A7] transition-all duration-300"
          >
            <Phone size={20} className="group-hover:animate-bounce" />
            (555) 123-4567
          </a>
        </div>

        <p className="text-white/20 text-sm mt-8">No credit card required. No commitment. Just a conversation.</p>
      </div>
    </section>
  );
}
