import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Dental Health Blog | PearlSmile Dental",
  description: "Expert dental health tips, cosmetic dentistry insights, and oral care guides from our team of specialists.",
};

const categories = ["All", "Cosmetic", "Implants", "Orthodontics", "Prevention", "Wellness", "Kids"];

const posts = [
  {
    tag: "Cosmetic", tagColor: "#00C9A7", featured: true,
    title: "The Complete Guide to Teeth Whitening in 2024",
    excerpt: "We break down every whitening method available — from OTC strips to professional laser treatments — so you can make the best choice for your smile and budget.",
    readTime: "8 min read", emoji: "✨",
    author: "Dr. Sarah Mitchell",
  },
  {
    tag: "Implants", tagColor: "#4A90E2",
    title: "Dental Implants vs Bridges: A Side-by-Side Comparison",
    excerpt: "Lose a tooth and suddenly have a big decision to make. Here's everything you need to know to choose wisely.",
    readTime: "7 min read", emoji: "🔲",
    author: "Dr. James Park",
  },
  {
    tag: "Wellness", tagColor: "#FF6B6B",
    title: "The Oral-Systemic Connection: Why Your Mouth Affects Your Entire Body",
    excerpt: "Groundbreaking research links oral bacteria to heart disease, diabetes, Alzheimer's, and more. Here's what it means for you.",
    readTime: "6 min read", emoji: "❤️",
    author: "Dr. Sarah Mitchell",
  },
  {
    tag: "Orthodontics", tagColor: "#9B59B6",
    title: "Invisalign vs Traditional Braces: Which Is Better for Adults?",
    excerpt: "If you're considering straightening your teeth as an adult, this honest comparison will help you decide.",
    readTime: "5 min read", emoji: "😁",
    author: "Dr. Priya Sharma",
  },
  {
    tag: "Prevention", tagColor: "#2ECC71",
    title: "7 Daily Habits That Are Secretly Destroying Your Teeth",
    excerpt: "You brush and floss — so why do you still get cavities? These common habits might be undoing all your hard work.",
    readTime: "4 min read", emoji: "🦷",
    author: "Dr. Carlos Rivera",
  },
  {
    tag: "Kids", tagColor: "#FFD700",
    title: "How to Make the Dentist Fun for Kids (Not Terrifying)",
    excerpt: "As a pediatric dentist, I've seen it all. Here are my top strategies to help your child build a lifelong positive relationship with dental care.",
    readTime: "5 min read", emoji: "👶",
    author: "Dr. Carlos Rivera",
  },
  {
    tag: "Cosmetic", tagColor: "#00C9A7",
    title: "Porcelain Veneers: Are They Really Worth It?",
    excerpt: "A transparent, honest look at the costs, risks, and remarkable results of the most popular cosmetic dental procedure.",
    readTime: "6 min read", emoji: "💎",
    author: "Dr. Sarah Mitchell",
  },
  {
    tag: "Wellness", tagColor: "#FF6B6B",
    title: "The Connection Between Stress and Your Dental Health",
    excerpt: "Grinding, jaw pain, mouth sores — stress manifests in your mouth in surprising ways. Here's how to protect yourself.",
    readTime: "5 min read", emoji: "🧠",
    author: "Dr. James Park",
  },
];

export default function BlogPage() {
  const featured = posts.find(p => p.featured);
  const rest = posts.filter(p => !p.featured);

  return (
    <main className="pt-24 bg-[#FFF8F0] min-h-screen">
      {/* Header */}
      <section className="py-16 bg-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient-dark opacity-60" />
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-[#00C9A7]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C9A7]/15 border border-[#00C9A7]/20 text-[#00C9A7] text-sm font-medium mb-4">
            📰 Expert Insights
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-black text-white mb-4">
            Dental Health <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-white/50 text-xl">Evidence-based advice from our team of dental specialists.</p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" className="w-full fill-[#FFF8F0]">
            <path d="M0 20 C360 40 720 0 1080 20 C1260 30 1380 25 1440 20 L1440 40 L0 40 Z" />
          </svg>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Search + filters */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-12">
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              className="pl-10 pr-6 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#00C9A7] focus:ring-2 focus:ring-[#00C9A7]/20 w-64 transition-all"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  i === 0
                    ? "bg-[#0A1628] text-white"
                    : "bg-white border border-gray-200 text-[#718096] hover:border-[#00C9A7] hover:text-[#00C9A7]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured */}
        {featured && (
          <div className="mb-12">
            <Link href="#" className="group block bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
              <div className="grid md:grid-cols-2">
                <div
                  className="h-64 md:h-auto relative overflow-hidden flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #00C9A720 0%, #00C9A740 100%)" }}
                >
                  <span className="text-9xl group-hover:scale-110 transition-transform duration-500">{featured.emoji}</span>
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#00C9A7] rounded-full text-white text-xs font-bold">
                    ⭐ Featured
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-[#00C9A7]">{featured.tag}</span>
                    <div className="flex items-center gap-1 text-[#718096] text-xs">
                      <Clock size={11} /> {featured.readTime}
                    </div>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0A1628] mb-4 group-hover:text-[#00C9A7] transition-colors leading-snug">
                    {featured.title}
                  </h2>
                  <p className="text-[#718096] leading-relaxed mb-6">{featured.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#718096]">By {featured.author}</span>
                    <div className="flex items-center gap-1.5 text-[#00C9A7] font-semibold text-sm">
                      Read article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <Link
              key={i}
              href="#"
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="h-48 relative overflow-hidden flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${post.tagColor}15 0%, ${post.tagColor}30 100%)` }}
              >
                <span className="text-7xl group-hover:scale-110 transition-transform duration-500">{post.emoji}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: post.tagColor }}>{post.tag}</span>
                  <div className="flex items-center gap-1 text-[#718096] text-xs">
                    <Clock size={11} /> {post.readTime}
                  </div>
                </div>
                <h3 className="font-display font-bold text-[#0A1628] text-lg leading-snug mb-3 group-hover:text-[#00C9A7] transition-colors">
                  {post.title}
                </h3>
                <p className="text-[#718096] text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#718096]">By {post.author}</span>
                  <div className="flex items-center gap-1 text-[#00C9A7] text-sm font-semibold">
                    Read <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load more */}
        <div className="text-center mt-12">
          <button className="px-10 py-4 border-2 border-[#0A1628] text-[#0A1628] font-semibold rounded-xl hover:bg-[#0A1628] hover:text-white transition-all duration-300">
            Load More Articles
          </button>
        </div>
      </div>
    </main>
  );
}
