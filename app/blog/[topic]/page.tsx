import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { blogTopics } from "@/data/blogContent";

type Props = { params: Promise<{ topic: string }> };
export function generateStaticParams() { return blogTopics.map(({ slug }) => ({ topic: slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
 const { topic: slug } = await params;
 const topic = blogTopics.find(item => item.slug === slug);
 return { title: `${topic?.name ?? "Topic not found"} | Insights`, description: topic?.description ?? "Explore B2B growth insights.", alternates: { canonical: `/blog/${slug}` }, robots: { index: false, follow: true }, openGraph: { title: `${topic?.name ?? "Insights"} | Maneesh Seepana`, description: topic?.description ?? "Explore B2B growth insights.", type: "website", url: `/blog/${slug}` }, twitter: { card: "summary_large_image", title: `${topic?.name ?? "Insights"} | Maneesh Seepana`, description: topic?.description ?? "Explore B2B growth insights." } };
}
export default async function TopicPage({ params }: Props) {
 const { topic: slug } = await params;
 const topic = blogTopics.find(item => item.slug === slug);
 if (!topic) notFound();
 return <main id="main-content" className="insights-page"><section className="insights-topic-page insights-container"><Link className="insights-author-link" href="/blog"><ArrowLeft size={16} /> All Insights</Link><span className="insights-coming">Coming soon</span><h1>{topic.name}</h1><p>{topic.description}</p><p className="insights-topic-note">New perspectives are on the way. Come back soon for practical ideas on building and scaling B2B businesses.</p><Link className="insights-button" href="/book-a-call">Book a Call <ArrowUpRight size={16} /></Link></section></main>;
}
