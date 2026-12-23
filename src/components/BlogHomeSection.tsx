"use client";

import { ArrowRight, Clock, Calendar } from "lucide-react";
import Link from "next/link";
import { blogData } from "@/data/blogData"; 

export default function BlogHomeSection() {
  const recentPosts = blogData.slice(0, 3);

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-5">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex rounded-full bg-purple-100 px-4 py-2 mb-4">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-purple-700 sm:text-sm">Blogs</p>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 md:text-5xl">Latest from our blog</h2>
            <p className="mt-4 text-base text-slate-500 md:text-lg">
              Expert advice, repair guides, and industry news to help you get the most out of your everyday devices.
            </p>
          </div>
          
          <Link href="/blog" className="group hidden md:inline-flex items-center gap-2 rounded-full bg-slate-50 px-6 py-3 font-medium text-slate-900 transition-all hover:bg-slate-100">
            View all posts
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post) => (
            <article key={post.id} className="group flex flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-900/5 relative">
              <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-10" aria-label={`Read more about ${post.title}`} />
              
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img src={post.image} alt={post.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900 shadow-sm backdrop-blur-md z-20">Guide</div>
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-8 relative z-20 pointer-events-none">
                <div className="mb-4 flex items-center gap-4 text-xs font-medium text-slate-500">
                  <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {post.date}</div>
                  <div className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {post.readTime}</div>
                </div>
                <h3 className="mb-3 text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#8b21ff] md:text-2xl line-clamp-2">{post.title}</h3>
                <p className="mb-6 flex-1 text-sm text-slate-500 md:text-base line-clamp-3">{post.excerpt}</p>
                <div className="mt-auto border-t border-slate-100 pt-5">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#8b21ff] transition-colors group-hover:text-purple-700">
                    Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}