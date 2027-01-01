import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Diamond, TrendingUp, Target, Megaphone, FileText, Rocket } from "lucide-react";
import { blogTopics, featuredInsights, latestArticles } from "@/data/blogContent";
const portrait = { url: "/maneesh-author-portrait.png" };

const topicIcons = [TrendingUp, Target, Megaphone, Rocket, Diamond, FileText];

export default function BlogPage() {
  return (
    <main id="main-content" className="insights-page">
      <div className="insights-container">
        <section className="insights-hero" aria-labelledby="insights-heading">
          <h1 id="insights-heading">Insights on Building and Scaling <em>B2B Businesses.</em></h1>
          <p>Practical perspectives on positioning, demand generation, go-to-market strategy, and building predictable sales pipelines for SaaS and AI companies.</p>
          <a className="insights-button" href="#latest-articles">Explore Latest Articles <ArrowDown size={16} /></a>
        </section>

        <section className="insights-section" aria-labelledby="featured-heading">
          <div className="insights-section-title"><h2 id="featured-heading">Featured Insights</h2></div>
          <p className="insights-sample-note">Sample articles · Full insights coming soon</p>
          <div className="insights-featured-grid">
            {featuredInsights.map((article, index) => (
              <article className="insights-article" key={article.title}>
                <div className={`insights-art insights-art-${article.visual}`} aria-hidden="true">
                  {article.visual === "growth" && <><div className="insights-bars"><i /><i /><i /><i /></div><TrendingUp size={88} strokeWidth={1} /></>}
                  {article.visual === "notes" && <div className="insights-paper">Positioning<br />Messaging<br />Market fit<br /><em>Growth.</em></div>}
                  {article.visual === "strategy" && <><Diamond size={88} strokeWidth={0.8} /><span className="insights-art-caption">Clarity before scale</span></>}
                  {article.visual === "target" && <Target size={110} strokeWidth={0.8} />}
                  <span className="insights-art-number">0{index + 1}</span>
                </div>
                <div className="insights-article-copy"><span className="insights-eyebrow">{article.topic}</span><h3>{article.title}</h3><p>{article.description}</p><span className="insights-coming">Coming soon</span></div>
              </article>
            ))}
          </div>
        </section>

        <section id="latest-articles" className="insights-section" aria-labelledby="latest-heading">
          <div className="insights-section-title"><h2 id="latest-heading">Latest Articles</h2></div>
          <div className="insights-latest-list">
            {latestArticles.map((article) => <article className="insights-latest" key={article.title}><img className="insights-latest-cover" src={article.cover} alt="" width={960} height={640} loading="lazy" /><div><span className="insights-eyebrow">{article.topic}</span><h3>{article.title}</h3><div className="insights-meta"><time dateTime={article.datetime}>{article.date}</time><span>·</span><span>{article.reading}</span><span>·</span><span>Sample article</span></div></div><span className="insights-coming">Coming soon</span></article>)}
          </div>
        </section>

        <section className="insights-section" aria-labelledby="topics-heading">
          <div className="insights-section-title"><h2 id="topics-heading">Explore by Topic</h2></div>
          <div className="insights-topic-grid">{blogTopics.map((topic, index) => { const Icon = topicIcons[index] ?? Diamond; return <Link className="insights-topic" href={`/blog/${topic.slug}`} key={topic.slug}><Icon size={28} strokeWidth={1.3} /><span>{topic.name}</span><ArrowUpRight size={16} className="insights-topic-arrow" /></Link>; })}</div>
        </section>

        <section className="insights-author" aria-labelledby="author-heading">
          <div className="insights-author-photo"><img src={portrait.url} alt="Maneesh Seepana" width={520} height={512} loading="lazy" /></div>
          <div><h2 id="author-heading">About the Author</h2><p>I'm Maneesh Seepana, a Demand Generation Strategist working with B2B SaaS and AI companies to strengthen their positioning, attract the right customers, and build qualified sales pipelines.</p><p>I write about the strategies, mistakes, and ideas that influence how businesses attract customers and grow revenue.</p><Link className="insights-author-link" href="/book-a-call">Let’s talk growth <ArrowUpRight size={17} /></Link></div>
        </section>
      </div>
    </main>
  );
}

export const metadata: Metadata = {
  title: "Insights on B2B Growth",
  description: "Practical perspectives on positioning, demand generation, go-to-market strategy, and predictable sales pipelines for SaaS and AI companies.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Insights on Building and Scaling B2B Businesses", description: "Practical perspectives on B2B growth from Maneesh Seepana.", type: "website", url: "/blog" },
  twitter: { card: "summary_large_image", title: "Insights on B2B Growth | Maneesh Seepana", description: "Practical perspectives on B2B growth from Maneesh Seepana." },
};
