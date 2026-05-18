import Link from "next/link";
import { ArrowRight, Shield, Clock, Award, Heart, Zap, Users } from "lucide-react";

const reasons = [
  { icon: Shield, title: "Pain-Free Promise", desc: "Our advanced sedation and gentle technique guarantee a comfortable experience every single visit." },
  { icon: Clock, title: "Same-Day Appointments", desc: "Urgent dental need? We'll see you today. No waiting weeks for the care you need now." },
  { icon: Award, title: "Award-Winning Doctors", desc: "Our team of 8 specialists holds over 50 certifications and has been recognized regionally and nationally." },
  { icon: Heart, title: "Patient-First Approach", desc: "Every treatment plan is tailored to your goals, budget, and comfort level. No cookie-cutter dentistry here." },
  { icon: Zap, title: "Cutting-Edge Technology", desc: "3D imaging, digital impressions, laser dentistry — we invest in the best so you get the best outcomes." },
  { icon: Users, title: "Whole Family Welcome", desc: "From toddlers to grandparents, our warm environment and diverse expertise serves every generation." },
];

const process = [
  { step: "01", title: "Free Consultation", desc: "Meet your dentist, share your goals, get a full oral health assessment." },
  { step: "02", title: "Custom Plan", desc: "Receive a personalized treatment roadmap with clear pricing and timelines." },
  { step: "03", title: "Comfortable Treatment", desc: "Experience gentle, efficient care using the latest technology." },
  { step: "04", title: "Stunning Results", desc: "Leave with a smile that transforms your confidence and your life." },
];

export default function WhyUsSection() {
  return (
    <section className="py-24 bg-[#FFF8F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C9A7]/10 border border-[#00C9A7]/20 text-[#00C9A7] text-sm font-medium mb-4">
              Why PearlSmile?
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-black text-[#0A1628] mb-6 leading-tight">
              The Dental Experience
              <span className="block text-gradient"> You Actually Deserve</span>
            </h2>
            <p className="text-[#718096] text-lg leading-relaxed mb-8">
              We know most people dread the dentist. That's exactly why we built a completely different kind of practice — one where you leave feeling genuinely cared for.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-[#00C9A7] font-semibold hover:gap-3 transition-all"
            >
              Meet our team <ArrowRight size={16} />
            </Link>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((r, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-white border border-gray-100 hover:border-[#00C9A7]/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#00C9A7]/10 flex items-center justify-center mb-3 group-hover:bg-[#00C9A7]/20 transition-colors">
                  <r.icon size={18} className="text-[#00C9A7]" />
                </div>
                <h3 className="font-semibold text-[#0A1628] mb-1.5 text-sm">{r.title}</h3>
                <p className="text-[#718096] text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div>
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl font-bold text-[#0A1628]">
              Your Journey to a <span className="text-gradient">Perfect Smile</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-8 left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-0.5 bg-gradient-to-r from-[#00C9A7]/30 via-[#00C9A7] to-[#00C9A7]/30" />
            
            {process.map((p, i) => (
              <div key={i} className="relative text-center">
                <div className="relative inline-flex w-16 h-16 items-center justify-center mx-auto mb-4">
                  <div className="absolute inset-0 bg-[#00C9A7] rounded-2xl rotate-12 opacity-20" />
                  <div className="absolute inset-0 bg-[#0A1628] rounded-2xl flex items-center justify-center">
                    <span className="text-[#00C9A7] font-bold text-xl">{p.step}</span>
                  </div>
                </div>
                <h4 className="font-semibold text-[#0A1628] mb-2">{p.title}</h4>
                <p className="text-[#718096] text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
