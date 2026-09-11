import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/data/mock';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: 'Article introuvable' };

  return {
    title: `${post.title} — Blog | BAOL UP GRAPHIC`,
    description: post.summary,
  };
}

export default async function SingleBlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="pt-28 pb-32 bg-[#f8fafb]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 mb-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-extrabold text-[#537180] hover:text-[#155678] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour aux articles</span>
        </Link>
      </div>

      <article className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className="mb-6 flex items-center gap-3 text-xs">
          <span className="font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-[#155678] text-white shadow-xs">
            {post.category}
          </span>
          <span className="text-[#537180] font-medium">• {post.date}</span>
          <span className="text-[#537180] font-medium">• {post.readTime}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0e2b3b] font-sans tracking-tight leading-[1.05] mb-8">
          {post.title}
        </h1>

        <div className="flex items-center gap-3 py-6 border-y border-[#155678]/15 mb-10">
          <div className="relative w-11 h-11 rounded-full overflow-hidden bg-neutral-200">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#0e2b3b]">{post.author.name}</h4>
            <p className="text-xs text-[#537180]">{post.author.role}</p>
          </div>
        </div>

        <div className="relative h-[360px] sm:h-[480px] rounded-3xl overflow-hidden border border-[#155678]/20 shadow-xl mb-12 bg-[#0a1b24]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="prose prose-lg max-w-none text-[#537180] leading-relaxed space-y-6">
          <p className="text-xl font-semibold text-[#0e2b3b] leading-relaxed">
            {post.summary}
          </p>
          <p>{post.content}</p>
          <p>
            Dans notre pratique quotidienne à <strong>BAOL UP GRAPHIC</strong>, nous constatons que les
            entreprises qui investissent tôt dans une cohérence stylistique solide réduisent de plus de 40%
            leurs dépenses d’acquisition marketing, car la mémorisation de leur marque devient instantanée.
          </p>
        </div>

        {/* CTA Contact en bas d'article */}
        <div className="mt-16 pt-12 border-t border-[#155678]/15 flex flex-col sm:flex-row items-center justify-between gap-6 bg-white p-8 rounded-3xl border border-[#155678]/15 shadow-xs">
          <div>
            <h3 className="text-lg font-bold text-[#0e2b3b] font-sans mb-1">
              Vous souhaitez repenser votre identité de marque ?
            </h3>
            <p className="text-xs text-[#537180]">Nos directeurs artistiques analysent votre projet sous 24h.</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#155678] hover:bg-[#07d88d] text-white hover:text-[#0a1b24] text-xs uppercase tracking-wider font-extrabold px-6 py-3.5 rounded-full transition-all shadow-md shrink-0"
          >
            <span>Démarrer un projet</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    </main>
  );
}
