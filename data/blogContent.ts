export const blogTopics = [
  { name: "Demand Generation", slug: "demand-generation", description: "Create demand and turn buyer interest into qualified sales conversations." },
  { name: "Go-To-Market Strategy", slug: "go-to-market-strategy", description: "Connect your market, message, and sales motion into a focused growth strategy." },
  { name: "Paid Acquisition", slug: "paid-acquisition", description: "Make paid channels work harder for your pipeline, not just your traffic." },
  { name: "SaaS Growth", slug: "saas-growth", description: "Explore the systems and decisions behind sustainable SaaS growth." },
  { name: "Positioning & Messaging", slug: "positioning-messaging", description: "Build a clear narrative that helps the right buyers understand your value." },
  { name: "Content & Distribution", slug: "content-distribution", description: "Create useful content and bring it to the people who need it most." },
] as const;

// Design samples, not published articles. Keep these cards non-interactive.
export const featuredInsights = [
  { topic: "Demand Generation", title: "Why More Marketing Doesn’t Always Mean More Pipeline", description: "It’s not about doing more. It’s about doing the right things.", visual: "growth" },
  { topic: "Positioning", title: "26 Mistakes SaaS Founders Should Avoid in 2027", description: "Learn from the common mistakes that hold back growth.", visual: "notes" },
  { topic: "Go-To-Market Strategy", title: "Why Positioning Matters More Than Your Marketing Budget", description: "A stronger positioning drives better growth, not just more spend.", visual: "strategy" },
  { topic: "Demand Capture", title: "The Difference Between Generating Leads and Generating Demand", description: "Go deeper, attract the right customers, and build a stronger pipeline.", visual: "target" },
] as const;

export const latestArticles = [
  { title: "Why Your SaaS Product Isn’t Converting Visitors Into Customers", topic: "SaaS Growth", date: "Dec 20, 2026", datetime: "2026-12-20", reading: "6 min read", cover: "/blog-conversion.webp" },
  { title: "Building a Predictable Sales Pipeline in 2027", topic: "Demand Generation", date: "Dec 15, 2026", datetime: "2026-12-15", reading: "8 min read", cover: "/blog-pipeline.webp" },
  { title: "The Role of Content in B2B Demand Generation", topic: "Content & Distribution", date: "Dec 10, 2026", datetime: "2026-12-10", reading: "5 min read", cover: "/blog-content.webp" },
] as const;