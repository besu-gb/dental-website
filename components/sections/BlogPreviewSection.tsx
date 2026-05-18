import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

const posts = [
  {
    tag: "Cosmetic", tagColor: "#00C9A7",
    title: "The Truth About Teeth Whitening: What Actually Works",
    excerpt: "We separate the myths from the facts about at-home kits, professional treatments, and whitening toothpaste.",
    readTime: "5 min read",
    emoji: "✨",
    bg: "#00C9A7",
  },
  {
    tag: "Implants", tagColor: "#4A90E2",
    title: "Dental Implants vs Bridges: Which Is Right For You?",
    excerpt: "A comprehensive side-by-side comparison to help you make the best decision for your long-term oral health.",
    readTime: "7 min read",
    emoji: "🔲",
    bg: "#4A90E2",
  },
  {
    tag: "Wellness", tagColor: "#FF6B6B",
    title: "How Your Oral Health Affects Your Heart, Brain & Body",
    excerpt: "The science-backed connection between dental hygiene and systemic diseases that every patient should know.",
    readTime: "6 min read",
    emoji: "❤️",
    bg: "#FF6B6B",
  },
];

export default function BlogPreviewSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none mesh-gradient" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C9A7]/10 border border-[#00C9A7]/20 text-[#00C9A7] text-sm font-medium mb-4">
              📰 Dental Insights
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-black text-[#0A1628]">
              From Our <span className="text-gradient">Expert Blog</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="flex items-center gap-2 text-[#00C9A7] font-semibold hover:gap-3 transition-all shrink-0"
          >
            View all articles <ArrowRight size={16} />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <Link
              key={i}
              href="/blog"
              className="group block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image area */}
              <div
                className="h-48 relative overflow-hidden flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${post.bg}20 0%, ${post.bg}40 100%)` }}
              >
                <span className="text-7xl group-hover:scale-110 transition-transform duration-500">{post.emoji}</span>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(135deg, ${post.bg}10, ${post.bg}30)` }} />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: post.tagColor }}
                  >
                    {post.tag}
                  </span>
                  <div className="flex items-center gap-1 text-[#718096] text-xs">
                    <Clock size={11} />
                    {post.readTime}
                  </div>
                </div>
                <h3 className="font-display font-bold text-[#0A1628] text-lg leading-snug mb-3 group-hover:text-[#00C9A7] transition-colors">
                  {post.title}
                </h3>
                <p className="text-[#718096] text-sm leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-1.5 text-[#00C9A7] text-sm font-semibold">
                  Read more <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
