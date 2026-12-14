import Link from "next/link";
import { constructMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/data/blog-posts";
import { ChevronRight } from "lucide-react";

export const metadata = constructMetadata({
  title: "GAMCA Medical Guides for Pakistan | Gamca Centre Blog",
  description:
    "Plain guides on the GAMCA (Wafid) medical for Pakistani workers: fees, token booking, report check, validity and what to do if you are Unfit.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${siteConfig.url}/blog` },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-amber-700 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-slate-800 font-semibold">Guides</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#061224] tracking-tight">GAMCA Medical Guides</h1>
        <p className="text-slate-600 text-sm mt-3 max-w-2xl">
          Plain answers on the GAMCA (Wafid) medical for Pakistani workers going to the Gulf, with sources for every
          fee and date.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-amber-500/50 transition-all"
            >
              <h2 className="text-base font-bold text-[#061224]">{post.h1}</h2>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{post.description}</p>
              <span className="text-xs font-bold text-amber-700 mt-3 inline-block">Read the guide →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
