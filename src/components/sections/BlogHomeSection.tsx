import Link from 'next/link';
import Image from 'next/image';
import { BLOG_POSTS } from '@/data/mock';
import { ArrowUpRight } from 'lucide-react';

export default function BlogHomeSection() {
  return (
    <section className="py-24 lg:py-36 bg-[#f0f4f7] relative border-t border-[#155678]/15">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-[#155678]/20 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#155678] block mb-3">
              Insights & Inspiration
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0e2b3b] font-sans tracking-tight">
              Pensées & Tendances Design
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-extrabold text-[#155678] hover:text-[#07d88d] transition-colors"
          >
            <span>Voir tous les articles</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <article key={post.id} className="group flex flex-col justify-between">
              <div>
                <Link href={`/blog/${post.slug}`} className="block relative h-60 rounded-3xl overflow-hidden mb-6 bg-neutral-900 border border-[#155678]/15">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/95 text-[#155678] backdrop-blur-md">
                      {post.category}
                    </span>
                  </div>
                </Link>

                <div className="flex items-center gap-3 text-xs text-[#537180] mb-3 font-medium">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-[#0e2b3b] group-hover:text-[#155678] transition-colors line-clamp-2 leading-snug mb-3 font-sans">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="text-[#537180] text-sm line-clamp-3 leading-relaxed mb-6">
                  {post.summary}
                </p>
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#155678] group-hover:text-[#07d88d] group-hover:gap-3 transition-all"
              >
                <span>Lire l’article</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
