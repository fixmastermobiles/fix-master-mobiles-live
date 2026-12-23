import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { blogData } from "@/data/blogData";
import WhatsappButton from "@/components/WhatsappButton";

export default function BlogPage() {
  return (
    <>
      <Header />
      <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <Breadcrumb />
      </div>
      <main className="bg-gray-50/50 min-h-screen pt-16 pb-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-purple-600 sm:text-sm mb-2">Blogs</p>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight mb-4">FixMaster Insights & Guides</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogData.map((blog) => (
              <article key={blog.id} className="group border border-gray-200 rounded-2xl bg-white flex flex-col overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 relative">
                <Link href={`/blog/${blog.slug}`} className="absolute inset-0 z-10" />

                <div className="relative w-full h-52 bg-gray-100 overflow-hidden">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>

                <div className="p-7 flex flex-col flex-grow relative z-20 pointer-events-none">
                  <div className="flex items-center gap-4 text-[11px] font-bold text-gray-400 mb-4 uppercase tracking-widest">
                    <span>{blog.date}</span><span className="text-[#8b21ff]">{blog.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#8b21ff]">{blog.title}</h2>
                  <p className="text-gray-500 mb-8 flex-grow leading-relaxed text-sm line-clamp-3">{blog.excerpt}</p>
                  <div className="inline-flex items-center justify-center bg-[#8b21ff] text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-purple-700 self-start text-sm pointer-events-none">
                    Read Article &rarr;
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsappButton />
    </>
  );
}