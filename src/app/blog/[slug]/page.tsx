import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { constructMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { blogPosts, getBlogPost } from "@/data/blog-posts";
import RichText, { plainText } from "@/components/blog/RichText";
import { ChevronRight, HelpCircle, ShieldCheck } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const base = constructMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.published,
      modifiedTime: post.updated,
    },
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/blog/${post.slug}`;
  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.h1,
      description: post.description,
      datePublished: post.published,
      dateModified: post.updated,
      mainEntityOfPage: url,
      inLanguage: "en-PK",
      author: { "@id": `${siteConfig.url}/#organization` },
      publisher: { "@id": `${siteConfig.url}/#organization` },
      citation: post.sources.map((s) => s.url),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${siteConfig.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.h1, item: url },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-28 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-amber-700 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <Link href="/blog" className="hover:text-amber-700 transition-colors">Guides</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-slate-800 font-semibold truncate max-w-[180px] sm:max-w-xs">{post.h1}</span>
        </nav>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#061224] tracking-tight leading-tight">{post.h1}</h1>
        <p className="text-xs text-slate-500 mt-3">
          Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time> · Gamca Centre
        </p>

        <div
          dir="rtl"
          lang="ur"
          className="mt-6 p-5 bg-white rounded-2xl border border-amber-500/30 shadow-sm text-right text-base text-slate-700 leading-loose"
        >
          <p className="font-bold text-[#061224] mb-1">اردو خلاصہ</p>
          <p>{post.urduSummary}</p>
        </div>

        <div className="mt-8 bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200 space-y-5 text-[15px] text-slate-700 leading-relaxed">
          <p>{post.intro}</p>

          {post.body.map((block, idx) => {
            switch (block.type) {
              case "h2":
                return (
                  <h2 key={idx} className="text-xl font-bold text-[#061224] pt-3">
                    {block.text}
                  </h2>
                );
              case "p":
                return (
                  <p key={idx}>
                    <RichText text={block.text} />
                  </p>
                );
              case "ul":
                return (
                  <ul key={idx} className="list-disc pl-6 space-y-2">
                    {block.items.map((item, i) => (
                      <li key={i}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ul>
                );
              case "ol":
                return (
                  <ol key={idx} className="list-decimal pl-6 space-y-2">
                    {block.items.map((item, i) => (
                      <li key={i}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ol>
                );
              case "table":
                return (
                  <div key={idx} className="space-y-2">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm border border-slate-200 rounded-xl">
                        <thead className="bg-slate-50">
                          <tr>
                            {block.headers.map((h) => (
                              <th key={h} className="text-left p-3 font-bold text-[#061224] border-b border-slate-200">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row, r) => (
                            <tr key={r} className="border-b border-slate-100 align-top">
                              {row.map((cell, c) => (
                                <td key={c} className="p-3">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {block.note && <p className="text-xs text-slate-500"><RichText text={block.note} /></p>}
                  </div>
                );
            }
          })}

          <h2 className="text-xl font-bold text-[#061224] pt-3">Frequently asked questions</h2>
          <div className="space-y-3">
            {post.faqs.map((f) => (
              <div key={f.q} className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                <h3 className="font-bold text-[#061224] flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-1" />
                  {f.q}
                </h3>
                <p className="mt-1 pl-6">
                  <RichText text={f.a} />
                </p>
              </div>
            ))}
          </div>

          <div className="p-5 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
            <p className="font-semibold text-amber-950">
              <RichText text={post.cta} />
            </p>
          </div>

          <p className="text-xs text-slate-500">
            Sources:{" "}
            {post.sources.map((s, i) => (
              <span key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-amber-700">
                  {s.name}
                </a>
                {i < post.sources.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            Gamca Centre is an independent booking service, not the Wafid portal or the Gulf Health Council.
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-lg font-bold text-[#061224] mb-4">More guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="block bg-white p-4 rounded-xl border border-slate-200 hover:border-amber-500/50 text-sm font-semibold text-[#061224] transition-all"
              >
                {p.h1}
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
