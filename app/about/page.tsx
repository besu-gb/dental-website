import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Heart, Shield, Users } from "lucide-react";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "About Us | PearlSmile Dental",
  description: "Meet the passionate team of dental experts dedicated to transforming smiles and changing lives at PearlSmile Dental.",
};

const team = [
  { name: "Dr. Sarah Mitchell", role: "Lead Cosmetic Dentist", emoji: "👩‍⚕️", exp: "18 yrs", spec: "Veneers & Whitening", color: "#00C9A7" },
  { name: "Dr. James Park", role: "Implant Specialist", emoji: "👨‍⚕️", exp: "14 yrs", spec: "Implants & Oral Surgery", color: "#4A90E2" },
  { name: "Dr. Priya Sharma", role: "Orthodontist", emoji: "👩‍⚕️", exp: "12 yrs", spec: "Invisalign & Braces", color: "#9B59B6" },
  { name: "Dr. Carlos Rivera", role: "Pediatric Dentist", emoji: "👨‍⚕️", exp: "10 yrs", spec: "Children's Dentistry", color: "#2ECC71" },
];

const values = [
  { icon: Heart, title: "Compassion First", desc: "Every patient is treated like family. We listen, we care, and we never rush through an appointment." },
  { icon: Award, title: "Clinical Excellence", desc: "We pursue continuous education and the latest certifications so our patients receive cutting-edge care." },
  { icon: Shield, title: "Complete Transparency", desc: "No hidden fees, no unexpected costs. Every treatment plan is explained in plain English before anything begins." },
  { icon: Users, title: "Community Impact", desc: "We provide free dental care to underserved families quarterly through our Smile Forward Foundation initiative." },
];

const milestones = [
  { year: "2009", text: "PearlSmile founded by Dr. Sarah Mitchell with a vision for gentle, patient-first dentistry." },
  { year: "2013", text: "Expanded to a second treatment room; welcomed 1,000th patient. Added Dr. James Park to the team." },
  { year: "2017", text: "Installed state-of-the-art 3D CBCT scanner. Launched Smile Forward Foundation." },
  { year: "2021", text: "Named Best Dental Practice in the Bay Area. Welcomed pediatric specialist Dr. Rivera." },
  { year: "2024", text: "Expanded to full 8-dentist practice. Passed 5,000 patient milestone. Now booking same-day." },
];

export default function AboutPage() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-20 mesh-gradient-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, rgba(0,201,167,0.4) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#00C9A7]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C9A7]/15 border border-[#00C9A7]/20 text-[#00C9A7] text-sm font-medium mb-6">
            Our Story
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            We Believe Every Person
            <span className="block text-gradient">Deserves a Smile They Love</span>
          </h1>
          <p className="text-white/50 text-xl leading-relaxed max-w-2xl mx-auto">
            Founded in 2009 with a simple mission: to create a dental experience so warm and effective that patients actually look forward to their appointments.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-[#FFF8F0]">
            <path d="M0 30 C360 60 720 0 1080 30 C1260 45 1380 38 1440 30 L1440 60 L0 60 Z" />
          </svg>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-4xl font-black text-[#0A1628] mb-6">
              Not Just a Dentist. A <span className="text-gradient">Partner in Your Health.</span>
            </h2>
            <p className="text-[#718096] text-lg leading-relaxed mb-6">
              At PearlSmile, we know that a visit to the dentist can feel intimidating. That&apos;s why everything about our practice — from the soft lighting to the personalized care plans — is designed to make you feel safe, respected, and genuinely excited about your results.
            </p>
            <p className="text-[#718096] text-lg leading-relaxed mb-8">
              Our team doesn&apos;t just treat teeth. We listen to your story, understand your goals, and create a dental experience that fits your life. Whether it&apos;s a routine cleaning or a full smile transformation, you deserve outstanding care.
            </p>
            <Link href="/book" className="inline-flex items-center gap-2 bg-[#0A1628] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#132440] transition-all hover:-translate-y-0.5 hover:shadow-lg">
              Meet us in person <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {values.map((v, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#00C9A7]/30 hover:shadow-lg transition-all duration-300 group">
                <div className="w-10 h-10 rounded-xl bg-[#00C9A7]/10 flex items-center justify-center mb-4 group-hover:bg-[#00C9A7]/20 transition-colors">
                  <v.icon size={18} className="text-[#00C9A7]" />
                </div>
                <h3 className="font-semibold text-[#0A1628] mb-2 text-sm">{v.title}</h3>
                <p className="text-[#718096] text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-black text-[#0A1628] mb-4">
              Meet the <span className="text-gradient">Smile Makers</span>
            </h2>
            <p className="text-[#718096] text-lg max-w-xl mx-auto">Our team of 8 specialists brings together decades of experience across every area of dentistry.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="group text-center p-6 rounded-2xl border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300" style={{} }>
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full" style={{ background: `${member.color}20` }} />
                  <div className="absolute inset-2 rounded-full flex items-center justify-center text-4xl" style={{ background: `${member.color}15` }}>
                    {member.emoji}
                  </div>
                </div>
                <h3 className="font-display font-bold text-[#0A1628] mb-1">{member.name}</h3>
                <p className="text-[#718096] text-sm mb-3">{member.role}</p>
                <div className="flex gap-2 justify-center flex-wrap">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium text-white" style={{ background: member.color }}>{member.exp}</span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-[#718096]">{member.spec}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-[#00C9A7]/5 rounded-full blur-3xl -translate-x-1/2 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-black text-white mb-4">
              15 Years of <span className="text-gradient">Changing Smiles</span>
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00C9A7] via-[#00C9A7]/50 to-transparent" />
            {milestones.map((m, i) => (
              <div key={i} className={`relative flex items-start gap-6 mb-10 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}>
                <div className="md:w-1/2 pl-12 md:pl-0">
                  <div className={`p-5 glass rounded-xl border border-white/10 ${i % 2 === 0 ? "md:mr-10" : "md:ml-10"}`}>
                    <div className="text-[#00C9A7] font-bold text-xl mb-2">{m.year}</div>
                    <p className="text-white/60 text-sm leading-relaxed">{m.text}</p>
                  </div>
                </div>
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-[#00C9A7] border-4 border-[#0A1628] top-5" />
                <div className="hidden md:block w-1/2" />
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full fill-[#FFF8F0]">
            <path d="M0 30 C360 60 720 0 1080 30 C1260 45 1380 38 1440 30 L1440 60 L0 60 Z" />
          </svg>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
