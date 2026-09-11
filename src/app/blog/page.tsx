import Link from 'next/link';
import Image from 'next/image';
import { BLOG_POSTS } from '@/data/mock';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Blog & Insights — BAOL UP GRAPHIC | Tendances Design & Branding',
  description: 'Articles, analyses et retours d’expérience sur le branding, le packaging, l’IA générative et le design au Sénégal.',
};

export default function BlogPage() {
  return (
    <main className="pt-32 pb-24 bg-[#f8fafb]">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#155678]/10 border border-[#155678]/20 mb-4 backdrop-blur-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#07d88d]" />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#155678]">
            Insights & Inspiration
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#0e2b3b] font-sans tracking-tight leading-[0.95] mb-8">
          LE REGARD <br />
          <span className="text-[#07d88d]">DU STUDIO</span> <br />
          <span className="text-[#155678]">SUR LE DESIGN.</span>
        </h1>
        <p className="text-xl sm:text-2xl text-[#537180] max-w-3xl font-normal leading-relaxed">
          Pensées stratégiques, méthodologies d’agence et veille prospective autour du graphisme, du digital et de la culture visuelle en Afrique.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="group bg-white p-6 rounded-3xl border border-[#155678]/15 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link href={`/blog/${post.slug}`} className="block relative h-56 rounded-2xl overflow-hidden mb-6 bg-[#0a1b24] border border-[#155678]/20">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/95 text-[#155678] backdrop-blur-md shadow-xs">
                      {post.category}
                    </span>
                  </div>
                </Link>

                <div className="flex items-center gap-3 text-xs text-[#537180] mb-3 font-medium">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="text-xl font-bold text-[#0e2b3b] group-hover:text-[#155678] transition-colors leading-snug mb-3 font-sans">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-[#537180] text-sm line-clamp-3 leading-relaxed mb-6">
                  {post.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#155678]/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-7 h-7 rounded-full overflow-hidden bg-neutral-200">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-xs font-bold text-[#0e2b3b]">{post.author.name}</span>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="w-8 h-8 rounded-full bg-[#155678]/10 group-hover:bg-[#07d88d] group-hover:text-[#0a1b24] flex items-center justify-center text-[#155678] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4 font-bold" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
