// src/app/blog/[slug]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogData } from "@/data/blogData";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import WhatsappButton from "@/components/WhatsappButton";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL = "https://www.fixmastermobiles.com";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const blog = blogData.find((post) => post.slug === resolvedParams.slug);

  if (!blog) {
    return { title: 'Post Not Found | FixMaster Mobiles' };
  }

  // Fallback to blog.seo.canonical if provided, otherwise build it dynamically using the slug
  const canonicalUrl = blog.seo.canonical || `${SITE_URL}/blog/${blog.slug}`;

  return {
    title: blog.seo.title || `${blog.title} | FixMaster Mobiles`,
    description: blog.seo.description || blog.excerpt,
    keywords: blog.seo.keywords || '',
    alternates: {
      canonical: canonicalUrl, // <--- This dynamically outputs <link rel="canonical" href="..." />
    },
    openGraph: {
      title: blog.seo.title || blog.title,
      description: blog.seo.description || blog.excerpt,
      url: canonicalUrl,
      type: "article",
      images: [{ url: blog.image, alt: blog.alt || blog.title }],
    },
  };
}

export function generateStaticParams() {
  return blogData.map((blog) => ({
    slug: blog.slug,
  }));
}

export default async function SingleBlogPage({ params }: PageProps) {
  const resolvedParams = await params;
  const blog = blogData.find((post) => post.slug === resolvedParams.slug);

  if (!blog) {
    notFound();
  }

  return (
    <>
      <Header />

      <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumb />
      </div>

      <main className="bg-gradient-to-b from-gray-50/50 to-white min-h-screen py-10 lg:py-16">
        <div className="container mx-auto px-4 max-w-4xl">

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#8b21ff] mb-8 transition-colors group"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform duration-200">&larr;</span>
            Back to all articles
          </Link>

          <article className="bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-xl shadow-gray-100/80">

            <div className="px-6 pt-10 pb-8 md:px-16 md:pt-14 md:pb-10">
              <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-bold text-[#8b21ff] mb-6 uppercase tracking-wider">
                <span className="bg-purple-50 px-3 py-1 rounded-full">{blog.date}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                <span className="text-gray-500">{blog.readTime}</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6 leading-[1.12]">
                {blog.title}
              </h1>

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-normal">
                {blog.excerpt}
              </p>
            </div>

            <div className="px-4 md:px-12 mb-10">
              <div className="relative w-full h-[320px] md:h-[480px] bg-gray-100 rounded-3xl overflow-hidden shadow-inner">
                <img
                  src={blog.image}
                  alt={blog.alt || blog.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <div className="px-6 pb-12 md:px-16 md:pb-20">
              <div className="space-y-12">
                {blog.sections.map((section, idx) => (
                  <section key={idx} className="space-y-4 group">
                    {section.heading && (
                      <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-[#8b21ff] opacity-75"></span>
                        {section.heading}
                      </h2>
                    )}
                    <div className="pl-5 border-l-2 border-gray-100 group-hover:border-[#8b21ff]/40 transition-colors text-gray-700 text-base md:text-lg leading-relaxed">
                      <div dangerouslySetInnerHTML={{ __html: section.body }} />
                    </div>
                  </section>
                ))}
              </div>

            </div>
          </article>
        </div>
      </main>

      <Footer />
      <WhatsappButton />
    </>
  );
}