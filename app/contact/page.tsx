"use client";
import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

const faqs = [
  { q: "Do you accept dental insurance?", a: "Yes! We accept most major dental insurance plans including Delta Dental, Cigna, Aetna, and Blue Cross Blue Shield. Our team will verify your benefits before your appointment at no charge." },
  { q: "What if I have dental anxiety?", a: "Dental anxiety is completely normal — and it's one reason we built this practice. We offer nitrous oxide sedation, oral conscious sedation, and a gentle-first approach that puts your comfort above all else." },
  { q: "How quickly can I get an appointment?", a: "We offer same-week appointments for new patients and same-day slots for dental emergencies. Our online booking system shows real-time availability 24/7." },
  { q: "Do you offer financing?", a: "Absolutely. We offer 0% APR financing through CareCredit and Lending Club, with terms from 6 to 60 months. We also offer in-house payment plans for qualifying patients." },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-24 bg-[#FFF8F0]">
      {/* Header */}
      <section className="py-16 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient-dark opacity-60" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl md:text-6xl font-black text-white mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-white/50 text-xl">We're here 6 days a week. Reach us any way you like.</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" className="w-full fill-[#FFF8F0]">
            <path d="M0 20 C360 40 720 0 1080 20 C1260 30 1380 25 1440 20 L1440 40 L0 40 Z" />
          </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left: Contact info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Cards */}
            {[
              { icon: Phone, title: "Call Us", content: "(555) 123-4567", sub: "Mon–Sat, 8AM–6PM", href: "tel:+15551234567", color: "#00C9A7" },
              { icon: Mail, title: "Email Us", content: "hello@pearlsmile.com", sub: "Response within 1 hour", href: "mailto:hello@pearlsmile.com", color: "#4A90E2" },
              { icon: MapPin, title: "Visit Us", content: "123 Smile Avenue, Suite 200", sub: "San Francisco, CA 94102", href: "#map", color: "#FF6B6B" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors" style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}>
                  <item.icon size={20} style={{ color: item.color }} />
                </div>
                <div>
                  <p className="font-semibold text-[#0A1628] mb-0.5">{item.title}</p>
                  <p className="text-[#0A1628] font-medium text-sm">{item.content}</p>
                  <p className="text-[#718096] text-xs">{item.sub}</p>
                </div>
              </a>
            ))}

            {/* Hours */}
            <div className="p-5 bg-[#0A1628] rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-[#00C9A7]" />
                <h3 className="font-semibold text-white text-sm">Office Hours</h3>
              </div>
              <div className="space-y-2">
                {[
                  { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM" },
                  { day: "Saturday", hours: "9:00 AM – 3:00 PM" },
                  { day: "Sunday", hours: "Emergency Only" },
                ].map((h) => (
                  <div key={h.day} className="flex justify-between text-sm">
                    <span className="text-white/50">{h.day}</span>
                    <span className="text-[#00C9A7] font-medium">{h.hours}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#00C9A7] animate-pulse" />
                  <span className="text-white/40 text-xs">24/7 Emergency Line: (555) 123-HELP</span>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="p-5 bg-white rounded-2xl border border-gray-100">
              <h3 className="font-semibold text-[#0A1628] mb-3 text-sm">Follow Us</h3>
              <div className="flex gap-3">
                {[
                  { label: "Instagram", color: "#E1306C", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
                  { label: "Facebook", color: "#1877F2", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                  { label: "X", color: "#000", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                ].map((s) => (
                  <a key={s.label} href="#" aria-label={s.label}
                    className="w-9 h-9 rounded-xl border border-gray-100 hover:border-gray-200 flex items-center justify-center transition-all hover:shadow-sm">
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill={s.color}><path d={s.path}/></svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-12 text-center">
                <div className="w-20 h-20 bg-[#00C9A7]/15 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} className="text-[#00C9A7]" />
                </div>
                <h2 className="font-display text-3xl font-bold text-[#0A1628] mb-3">Message Sent!</h2>
                <p className="text-[#718096] mb-6">We'll respond to {form.email} within 1 hour during office hours.</p>
                <div className="flex gap-3 justify-center">
                  <button onClick={() => setSubmitted(false)} className="px-6 py-3 border border-gray-200 rounded-xl text-[#718096] hover:border-gray-300 transition-colors text-sm font-medium">
                    Send Another
                  </button>
                  <Link href="/book" className="px-6 py-3 bg-[#00C9A7] text-[#0A1628] font-bold rounded-xl hover:bg-[#00E5C0] transition-colors text-sm">
                    Book an Appointment
                  </Link>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8">
                <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-2">Send Us a Message</h2>
                <p className="text-[#718096] text-sm mb-7">We typically respond within 60 minutes during business hours.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#0A1628] mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#0A1628] mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all"
                        placeholder="(555) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#0A1628] mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#0A1628] mb-1.5">Subject</label>
                    <select
                      value={form.subject}
                      onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all text-[#718096] bg-white"
                    >
                      <option value="">Select a topic...</option>
                      <option>Appointment question</option>
                      <option>Insurance & billing</option>
                      <option>Treatment information</option>
                      <option>Dental emergency</option>
                      <option>Feedback</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#0A1628] mb-1.5">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#00C9A7] text-[#0A1628] font-bold py-4 rounded-xl hover:bg-[#00E5C0] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,201,167,0.3)] hover:-translate-y-0.5 flex items-center justify-center gap-2"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-[#0A1628]">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-[#0A1628] pr-4">{faq.q}</span>
                  <span className={`text-[#00C9A7] text-xl font-light transition-transform duration-300 flex-shrink-0 ${openFaq === i ? "rotate-45" : ""}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <p className="text-[#718096] leading-relaxed text-sm">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
