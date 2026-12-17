import { NextResponse } from 'next/server';

export async function GET() {
  const changelogs = [
    {
      title: 'v1.0 - Peluncuran Changelog Hub',
      slug: 'v1-0-launch',
      description: 'Versi pertama Changelog Hub dengan RSS feed publik.',
      date: new Date('2026-12-17').toUTCString(),
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Changelog Hub</title>
    <link>http://localhost:3000/changelog</link>
    <description>Update fitur dan perbaikan bug terbaru.</description>
    ${changelogs
      .map(
        (item) => `
    <item>
      <title>${item.title}</title>
      <link>http://localhost:3000/changelog/${item.slug}</link>
      <guid>http://localhost:3000/changelog/${item.slug}</guid>
      <pubDate>${item.date}</pubDate>
      <description>${item.description}</description>
    </item>`
      )
      .join('')}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}