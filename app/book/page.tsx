"use client";
import { useState } from "react";
import { CheckCircle2, Calendar, Clock, User, Phone, Mail, MessageSquare, ChevronRight, ChevronLeft, Star } from "lucide-react";

const services = [
  { id: "consult", label: "Free Consultation", desc: "Meet your dentist, free of charge", price: "FREE", icon: "💬" },
  { id: "whitening", label: "Teeth Whitening", desc: "Professional in-office treatment", price: "$299", icon: "✨" },
  { id: "implant", label: "Dental Implant", desc: "Permanent tooth replacement", price: "$1,299", icon: "🔲" },
  { id: "invisalign", label: "Invisalign", desc: "Clear aligner consultation", price: "$3,500", icon: "😁" },
  { id: "veneers", label: "Veneers", desc: "Porcelain smile transformation", price: "$899/tooth", icon: "💎" },
  { id: "cleaning", label: "Cleaning & Checkup", desc: "Full exam and professional clean", price: "$89", icon: "🦷" },
  { id: "emergency", label: "Emergency Care", desc: "Same-day urgent treatment", price: "From $150", icon: "🚨" },
  { id: "other", label: "Other / Not Sure", desc: "We'll help you figure it out", price: "FREE consult", icon: "❓" },
];

const times = ["8:00 AM", "8:30 AM", "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM"];

const doctors = [
  { id: "mitchell", name: "Dr. Sarah Mitchell", spec: "Cosmetic Specialist", emoji: "👩‍⚕️", rating: 4.9, reviews: 203 },
  { id: "park", name: "Dr. James Park", spec: "Implant Specialist", emoji: "👨‍⚕️", rating: 4.9, reviews: 178 },
  { id: "sharma", name: "Dr. Priya Sharma", spec: "Orthodontist", emoji: "👩‍⚕️", rating: 5.0, reviews: 142 },
  { id: "nopreference", name: "No Preference", spec: "Next available doctor", emoji: "🌟", rating: 4.9, reviews: 523 },
];

const steps = ["Service", "Date & Time", "Doctor", "Your Info", "Confirm"];

type FormData = {
  service: string;
  date: string;
  time: string;
  doctor: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  isNew: string;
};

export default function BookPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    service: "", date: "", time: "", doctor: "",
    firstName: "", lastName: "", email: "", phone: "", message: "", isNew: "yes",
  });

  const update = (key: keyof FormData, val: string) => setForm(prev => ({ ...prev, [key]: val }));

  const canNext = () => {
    if (step === 0) return !!form.service;
    if (step === 1) return !!form.date && !!form.time;
    if (step === 2) return !!form.doctor;
    if (step === 3) return !!form.firstName && !!form.lastName && !!form.email && !!form.phone;
    return true;
  };

  const handleSubmit = () => setSubmitted(true);

  const selectedService = services.find(s => s.id === form.service);
  const selectedDoctor = doctors.find(d => d.id === form.doctor);

  // Generate next 14 days
  const dates: { label: string; value: string; day: string }[] = [];
  for (let i = 1; i <= 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    if (d.getDay() !== 0) { // skip Sundays
      dates.push({
        label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        value: d.toISOString().split("T")[0],
        day: d.toLocaleDateString("en-US", { weekday: "short" }),
      });
    }
  }

  if (submitted) {
    return (
      <main className="pt-24 min-h-screen bg-[#FFF8F0] flex items-center justify-center">
        <div className="text-center max-w-xl mx-auto px-6 py-16">
          <div className="w-24 h-24 bg-[#00C9A7]/15 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle2 size={48} className="text-[#00C9A7]" />
          </div>
          <h1 className="font-display text-4xl font-black text-[#0A1628] mb-4">
            You're All Set! 🎉
          </h1>
          <p className="text-[#718096] text-lg mb-6 leading-relaxed">
            We've received your booking request for <strong>{selectedService?.label}</strong> with <strong>{selectedDoctor?.name}</strong> on <strong>{form.date}</strong> at <strong>{form.time}</strong>.
          </p>
          <div className="glass-light rounded-2xl p-6 mb-8 text-left border border-[#00C9A7]/20">
            <h3 className="font-semibold text-[#0A1628] mb-3">What happens next:</h3>
            <ul className="space-y-2 text-[#718096] text-sm">
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="text-[#00C9A7] mt-0.5 shrink-0" /> A confirmation email will arrive in the next 5 minutes.</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="text-[#00C9A7] mt-0.5 shrink-0" /> Our team will call you within 1 hour to confirm details.</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="text-[#00C9A7] mt-0.5 shrink-0" /> You'll receive a reminder SMS 24 hours before your visit.</li>
            </ul>
          </div>
          <button
            onClick={() => { setSubmitted(false); setStep(0); setForm({ service: "", date: "", time: "", doctor: "", firstName: "", lastName: "", email: "", phone: "", message: "", isNew: "yes" }); }}
            className="bg-[#0A1628] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[#132440] transition-colors"
          >
            Book Another Appointment
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 min-h-screen bg-[#FFF8F0]">
      {/* Header */}
      <section className="py-12 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient-dark opacity-60" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-black text-white mb-2">
            Book Your <span className="text-gradient">Appointment</span>
          </h1>
          <p className="text-white/50">Takes less than 2 minutes. Same-week slots available.</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" className="w-full fill-[#FFF8F0]">
            <path d="M0 20 C360 40 720 0 1080 20 C1260 30 1380 25 1440 20 L1440 40 L0 40 Z" />
          </svg>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Progress bar */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${
                    i < step ? "bg-[#00C9A7] border-[#00C9A7] text-white" :
                    i === step ? "border-[#00C9A7] text-[#00C9A7] bg-white" :
                    "border-gray-200 text-gray-300 bg-white"
                  }`}
                >
                  {i < step ? <CheckCircle2 size={16} /> : i + 1}
                </div>
                <span className={`mt-1.5 text-xs font-medium hidden sm:block ${i <= step ? "text-[#0A1628]" : "text-gray-300"}`}>{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`h-0.5 flex-1 mx-2 mb-4 transition-all duration-300 ${i < step ? "bg-[#00C9A7]" : "bg-gray-200"}`} style={{ width: "40px" }} />
              )}
            </div>
          ))}
        </div>

        {/* Step panels */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8 mb-6">
          {/* Step 0: Service */}
          {step === 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-2">What brings you in?</h2>
              <p className="text-[#718096] text-sm mb-6">Select the service you're interested in.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => update("service", s.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                      form.service === s.id
                        ? "border-[#00C9A7] bg-[#00C9A7]/5"
                        : "border-gray-100 hover:border-gray-200 bg-white"
                    }`}
                  >
                    <span className="text-2xl">{s.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#0A1628] text-sm">{s.label}</p>
                      <p className="text-[#718096] text-xs truncate">{s.desc}</p>
                    </div>
                    <span className={`text-xs font-bold whitespace-nowrap ${form.service === s.id ? "text-[#00C9A7]" : "text-[#718096]"}`}>{s.price}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Date & Time */}
          {step === 1 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-2">Pick a date & time</h2>
              <p className="text-[#718096] text-sm mb-6">All times are in Pacific Time (PST).</p>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3 text-sm font-medium text-[#0A1628]">
                  <Calendar size={16} className="text-[#00C9A7]" /> Choose a date
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {dates.slice(0, 10).map((d) => (
                    <button
                      key={d.value}
                      onClick={() => update("date", d.value)}
                      className={`flex flex-col items-center p-3 rounded-xl border-2 min-w-[60px] transition-all duration-200 ${
                        form.date === d.value ? "border-[#00C9A7] bg-[#00C9A7]/10" : "border-gray-100 hover:border-gray-200"
                      }`}
                    >
                      <span className="text-xs text-[#718096]">{d.day}</span>
                      <span className="font-bold text-[#0A1628] text-sm">{d.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3 text-sm font-medium text-[#0A1628]">
                  <Clock size={16} className="text-[#00C9A7]" /> Choose a time
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {times.map((t) => (
                    <button
                      key={t}
                      onClick={() => update("time", t)}
                      className={`p-2.5 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                        form.time === t ? "border-[#00C9A7] bg-[#00C9A7] text-white" : "border-gray-100 hover:border-[#00C9A7]/30 text-[#0A1628]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Doctor */}
          {step === 2 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-2">Choose your doctor</h2>
              <p className="text-[#718096] text-sm mb-6">All our doctors are excellent. Choose your preference.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {doctors.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => update("doctor", d.id)}
                    className={`flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                      form.doctor === d.id ? "border-[#00C9A7] bg-[#00C9A7]/5" : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-[#00C9A7]/15 flex items-center justify-center text-2xl flex-shrink-0">
                      {d.emoji}
                    </div>
                    <div>
                      <p className="font-semibold text-[#0A1628]">{d.name}</p>
                      <p className="text-[#718096] text-xs mb-1.5">{d.spec}</p>
                      <div className="flex items-center gap-1">
                        <Star size={11} fill="#FFD700" className="text-[#FFD700]" />
                        <span className="text-xs font-semibold text-[#0A1628]">{d.rating}</span>
                        <span className="text-xs text-[#718096]">({d.reviews} reviews)</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Your info */}
          {step === 3 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-2">Your Information</h2>
              <p className="text-[#718096] text-sm mb-6">We keep your information private and secure.</p>

              <div className="mb-4">
                <p className="text-sm font-medium text-[#0A1628] mb-2">Are you a new patient?</p>
                <div className="flex gap-3">
                  {["yes", "no"].map((v) => (
                    <button key={v} onClick={() => update("isNew", v)}
                      className={`px-5 py-2 rounded-xl border-2 text-sm font-medium transition-all ${form.isNew === v ? "border-[#00C9A7] bg-[#00C9A7]/10 text-[#00C9A7]" : "border-gray-200 text-[#718096]"}`}>
                      {v === "yes" ? "Yes, new patient" : "No, returning patient"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                {[
                  { key: "firstName", label: "First Name", icon: User, type: "text" },
                  { key: "lastName", label: "Last Name", icon: User, type: "text" },
                  { key: "email", label: "Email Address", icon: Mail, type: "email" },
                  { key: "phone", label: "Phone Number", icon: Phone, type: "tel" },
                ].map(({ key, label, icon: Icon, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-[#0A1628] mb-1.5">{label}</label>
                    <div className="relative">
                      <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type={type}
                        value={form[key as keyof FormData]}
                        onChange={(e) => update(key as keyof FormData, e.target.value)}
                        className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all"
                        placeholder={label}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#0A1628] mb-1.5">Any notes for us? (optional)</label>
                <div className="relative">
                  <MessageSquare size={14} className="absolute left-3 top-3 text-gray-400" />
                  <textarea
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    rows={3}
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 transition-all resize-none"
                    placeholder="Allergies, concerns, or anything else we should know..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirm */}
          {step === 4 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A1628] mb-2">Confirm Your Booking</h2>
              <p className="text-[#718096] text-sm mb-6">Please review your appointment details.</p>

              <div className="space-y-3 mb-6">
                {[
                  { label: "Service", value: `${selectedService?.icon} ${selectedService?.label} (${selectedService?.price})` },
                  { label: "Date", value: form.date },
                  { label: "Time", value: form.time },
                  { label: "Doctor", value: `${selectedDoctor?.emoji} ${selectedDoctor?.name}` },
                  { label: "Patient", value: `${form.firstName} ${form.lastName}` },
                  { label: "Email", value: form.email },
                  { label: "Phone", value: form.phone },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start justify-between p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <span className="text-sm text-[#718096] font-medium w-24 shrink-0">{label}</span>
                    <span className="text-sm text-[#0A1628] font-semibold text-right">{value}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#00C9A7]/10 border border-[#00C9A7]/20 text-sm text-[#00A88C]">
                <strong>✓ Free cancellation</strong> up to 24 hours before your appointment. No payment required to book.
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => setStep(s => s - 1)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-[#718096] font-medium hover:border-gray-300 transition-all ${step === 0 ? "invisible" : ""}`}
          >
            <ChevronLeft size={16} /> Back
          </button>

          {step < 4 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              disabled={!canNext()}
              className="flex items-center gap-2 bg-[#00C9A7] text-[#0A1628] font-bold px-8 py-3 rounded-xl hover:bg-[#00E5C0] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,201,167,0.3)] hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
            >
              Continue <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 bg-[#00C9A7] text-[#0A1628] font-bold px-8 py-3 rounded-xl hover:bg-[#00E5C0] transition-all hover:shadow-[0_0_30px_rgba(0,201,167,0.3)] hover:-translate-y-0.5"
            >
              Confirm Booking <CheckCircle2 size={16} />
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
