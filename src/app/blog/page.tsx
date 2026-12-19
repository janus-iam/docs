import Link from 'next/link';
import type { Metadata } from 'next';
import { blog } from '@/lib/source';

const dateFormat = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Notes on sign-in, email masking, authenticator apps, and the security signature.',
};

export default function BlogIndexPage() {
  const posts = [...blog.getPages()].sort((a, b) => {
    const aTime = Date.parse(a.data.pubDate ?? '');
    const bTime = Date.parse(b.data.pubDate ?? '');
    return (Number.isNaN(bTime) ? 0 : bTime) - (Number.isNaN(aTime) ? 0 : aTime);
  });

  return (
    <main className="mx-auto w-full max-w-(--fd-layout-width) px-4 py-12">
      <div className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
        <p className="mt-2 text-fd-muted-foreground">
          Notes on sign-in, email masking, authenticator apps, and the security signature.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {posts.map((post) => {
          const parsed = Date.parse(post.data.pubDate ?? '');
          return (
            <Link
              key={post.url}
              href={post.url}
              className="flex flex-col rounded-lg border p-5 transition-colors hover:bg-fd-muted"
            >
              <p className="font-medium">{post.data.title}</p>
              <p className="mt-2 text-sm text-fd-muted-foreground">{post.data.description}</p>
              {!Number.isNaN(parsed) && (
                <p className="mt-auto pt-4 text-xs text-fd-muted-foreground">
                  {dateFormat.format(parsed)}
                </p>
              )}
            </Link>
          );
        })}
      </div>
    </main>
  );
}
