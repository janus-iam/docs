import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CornerLeftUpIcon } from 'lucide-react';
import { buttonVariants } from '@janus-iam/ui/components/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@janus-iam/ui/components/card';
import { Separator } from '@janus-iam/ui/components/separator';
import { DocsBody } from 'fumadocs-ui/layouts/notebook/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { getMDXComponents } from '@/components/mdx';
import { cn } from '@/lib/cn';
import { blog } from '@/lib/source';

const dateFormat = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

function sortedPosts() {
  return [...blog.getPages()].sort((a, b) => {
    const aTime = Date.parse(a.data.pubDate ?? '');
    const bTime = Date.parse(b.data.pubDate ?? '');
    return (Number.isNaN(bTime) ? 0 : bTime) - (Number.isNaN(aTime) ? 0 : aTime);
  });
}

export default async function BlogPostPage(props: PageProps<'/blog/[slug]'>) {
  const params = await props.params;
  const page = blog.getPage([params.slug]);
  if (!page) notFound();

  const posts = sortedPosts();
  const index = posts.findIndex((post) => post.url === page.url);
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;
  const parsed = Date.parse(page.data.pubDate ?? '');
  const MDX = page.data.body;

  return (
    <article className="mx-auto flex w-full max-w-[900px] flex-col gap-8 px-4 py-10">
      <header className="flex flex-col items-start gap-3">
        <Link
          href="/blog"
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'sm' }),
            '-ml-2 text-fd-muted-foreground hover:text-fd-foreground',
          )}
        >
          <CornerLeftUpIcon data-icon="inline-start" className="size-3.5" />
          Back to Blog
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">{page.data.title}</h1>
        {page.data.description && (
          <p className="text-fd-muted-foreground">{page.data.description}</p>
        )}
        {!Number.isNaN(parsed) && (
          <time dateTime={page.data.pubDate} className="text-sm text-fd-muted-foreground">
            {dateFormat.format(parsed)}
          </time>
        )}
      </header>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(blog, page),
          })}
        />
      </DocsBody>
      {(newer || older) && (
        <nav className="grid gap-3 sm:grid-cols-2">
          <Separator className="col-span-full" />
          {older ? (
            <Link href={older.url} className="block">
              <Card
                size="sm"
                className="h-full rounded-lg py-0 transition-colors hover:bg-muted"
              >
                <CardHeader className="gap-1 py-(--card-spacing)">
                  <CardDescription className="text-xs">Older</CardDescription>
                  <CardTitle className="text-base font-medium">{older.data.title}</CardTitle>
                </CardHeader>
              </Card>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={newer.url} className="block text-end">
              <Card
                size="sm"
                className="h-full rounded-lg py-0 transition-colors hover:bg-muted"
              >
                <CardHeader className="gap-1 py-(--card-spacing)">
                  <CardDescription className="text-xs">Newer</CardDescription>
                  <CardTitle className="text-base font-medium">{newer.data.title}</CardTitle>
                </CardHeader>
              </Card>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </article>
  );
}

export function generateStaticParams(): { slug: string }[] {
  return blog.getPages().map((page) => ({
    slug: page.slugs[0] ?? '',
  }));
}

export async function generateMetadata(props: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const params = await props.params;
  const page = blog.getPage([params.slug]);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
