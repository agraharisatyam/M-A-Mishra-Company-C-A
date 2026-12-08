import { useState } from 'react';
import { Calendar, Clock, ArrowRight, X, User } from 'lucide-react';
import { blogPosts, BlogPost } from '../data/blogsData';

const categories = ['All', 'Audit & AI', 'Taxation', 'Corporate Law', 'Advisory'] as const;

export default function BlogsPage() {
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const filtered =
    selectedCat === 'All'
      ? blogPosts
      : blogPosts.filter((p) => p.category === selectedCat);

  return (
    <div className="mx-auto w-full px-4 py-14 sm:px-8 lg:px-12">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#7B3038]">
          &raquo; EDITORIAL INSIGHTS &amp; PUBLICATIONS
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#172B45] sm:text-5xl">
          Latest Blogs &amp; Perspectives
        </h1>
        <p className="mt-4 text-base text-[#64748B]">
          In-depth commentary on Audit &amp; AI, Direct &amp; Indirect Taxation, Corporate Law, and
          Financial Reporting from our Chartered Accountancy practice.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mt-10 flex flex-wrap gap-2 border-b border-[#E7EBF0] pb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              selectedCat === cat
                ? 'bg-[#172B45] text-[#FFFFFF]'
                : 'border border-[#E7EBF0] bg-[#FFFFFF] text-[#263445] hover:border-[#B69A72]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Blog Grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {filtered.map((post) => (
          <article
            key={post.id}
            onClick={() => setActivePost(post)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E7EBF0] bg-[#FFFFFF] shadow-xs transition hover:-translate-y-1 hover:border-[#B69A72] hover:shadow-xl"
          >
            <div className="relative h-52 w-full overflow-hidden bg-[#172B45]">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-lg bg-[#172B45]/90 px-2.5 py-1 text-[11px] font-bold text-[#B69A72]">
                {post.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-[#7B3038]" /> {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#B69A72]" /> {post.readTime}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-lg font-bold leading-snug text-[#172B45] group-hover:text-[#7B3038] transition">
                  {post.title}
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-[#64748B]">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-[#172B45] group-hover:text-[#7B3038]">
                Read Article <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B45]/70 p-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E7EBF0] bg-[#FFFFFF] shadow-2xl">
            <div className="relative h-56 w-full">
              <img
                src={activePost.imageUrl}
                alt={activePost.title}
                className="h-full w-full object-cover"
              />
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 rounded-full bg-[#172B45]/90 p-2 text-[#FFFFFF] hover:bg-[#7B3038] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-8">
              <span className="rounded-md bg-[#7B3038]/10 px-2.5 py-1 text-xs font-bold text-[#7B3038]">
                {activePost.category}
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#172B45]">
                {activePost.title}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1">
                  <User className="h-3.5 w-3.5 text-[#172B45]" /> {activePost.author}
                </span>
                <span>{activePost.date}</span>
                <span>{activePost.readTime}</span>
              </div>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#263445]">
                {activePost.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
