import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0A1628] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient-dark" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00C9A7]/10 rounded-full blur-3xl animate-blob pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-blob-delay pointer-events-none" />

      <div className="relative z-10 text-center px-6">
        <div className="text-[200px] font-display font-black text-gradient leading-none mb-4 opacity-20">
          404
        </div>
        <div className="-mt-16 mb-8">
          <div className="w-24 h-24 mx-auto mb-6">
            <svg viewBox="0 0 100 120" className="w-full h-full fill-[#00C9A7] opacity-80">
              <path d="M50 5 C30 5, 15 20, 15 38 C15 52, 20 62, 25 72 C30 85, 32 100, 40 105 C44 108, 48 106, 50 100 C52 106, 56 108, 60 105 C68 100, 70 85, 75 72 C80 62, 85 52, 85 38 C85 20, 70 5, 50 5 Z" />
            </svg>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-white/50 text-lg max-w-md mx-auto mb-8">
            Looks like this page went missing — just like a tooth! Let&apos;s get you back on track.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/" className="flex items-center gap-2 bg-[#00C9A7] text-[#0A1628] font-bold px-8 py-4 rounded-2xl hover:bg-[#00E5C0] transition-all hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(0,201,167,0.4)]">
              <Home size={18} /> Back to Home
            </Link>
            <Link href="/book" className="flex items-center gap-2 border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl hover:border-[#00C9A7] hover:text-[#00C9A7] transition-all">
              Book Appointment <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
