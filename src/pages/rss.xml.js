import { getCollection } from 'astro:content';

export async function GET() {
  const siteUrl = 'https://mortgage.socialninjas.in';
  const allPosts = await getCollection('blog');
  const posts = allPosts.sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime());

  const itemsXml = posts
    .map((post) => {
      const postUrl = `${siteUrl}/blog/${post.slug}/`;
      const pubDate = new Date(post.data.date).toUTCString();
      return `    <item>
      <title><![CDATA[${post.data.title}]]></title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description><![CDATA[${post.data.description}]]></description>
      <pubDate>${pubDate}</pubDate>
      <author>hello@socialninjas.in (Social Ninja's)</author>
      <category><![CDATA[${post.data.tag}]]></category>
    </item>`;
    })
    .join('\n');

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Mortgage Tools Blog – US Home Loan, Rate &amp; Amortization Guides</title>
    <link>${siteUrl}/blog</link>
    <description>Guides, PITI formulas, refinancing breakdowns, and amortization tutorials for US home buyers by Social Ninja's.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
    <managingEditor>hello@socialninjas.in (Social Ninja's)</managingEditor>
    <webMaster>hello@socialninjas.in (Social Ninja's)</webMaster>
    <copyright>Copyright ${new Date().getFullYear()} Social Ninja's. All rights reserved.</copyright>
${itemsXml}
  </channel>
</rss>`;

  return new Response(rssFeed.trim(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
}
