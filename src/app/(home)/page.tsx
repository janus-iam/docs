import Link from 'next/link';
import { Separator } from '@janus-iam/ui/components/separator';
import { accountSignupUrl } from '@/lib/shared';
import { blog } from '@/lib/source';

const dateFormat = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

const pillars = [
  {
    title: 'One door',
    description: 'Sign in once. Reach the places you already use, without starting over each time.',
  },
  {
    title: 'Yours to keep',
    description: 'Sovereign by design — your identity is not locked inside a single vendor’s walls.',
  },
  {
    title: 'Quieter online',
    description: 'Share less. Mask what does not need to travel when you connect somewhere new.',
  },
  {
    title: 'Know the real one',
    description: 'A private seal you learn to recognize, so lookalikes do not earn your trust.',
  },
] as const;

const ecosystem = [
  {
    title: 'Domus',
    description: 'Your home for accounts and settings. Coming soon.',
    href: '/docs/domus',
  },
  {
    title: 'Identicons',
    description: 'Visual seals that stay the same for you — and hard for impostors to fake.',
    href: '/docs/identicon',
  },
  {
    title: 'Mail proxy',
    description: 'A separate address for each connection. Coming soon.',
    href: '/docs/mail-proxy',
  },
  {
    title: 'KaC',
    description: 'How Janus is shaped and kept honest — written down, reviewable, repeatable.',
    href: '/docs/kac',
  },
  {
    title: 'Container',
    description: 'The runtime Janus ships with — deliberate, pared back, ready to run.',
    href: '/docs/container',
  },
  {
    title: 'Events',
    description: 'A clear trail of what happened when someone signed in or stepped away.',
    href: '/docs/events',
  },
] as const;

export default function HomePage() {
  const posts = [...blog.getPages()]
    .sort((a, b) => {
      const aTime = Date.parse(a.data.pubDate ?? '');
      const bTime = Date.parse(b.data.pubDate ?? '');
      return (Number.isNaN(bTime) ? 0 : bTime) - (Number.isNaN(aTime) ? 0 : aTime);
    })
    .slice(0, 3);

  return (
    <div className="relative flex flex-1 flex-col">
      <section className="relative mx-auto flex w-full max-w-5xl flex-col justify-center px-6 pb-20 pt-16 md:min-h-[78vh] md:px-10 md:pb-28 md:pt-24">
        <p className="mb-6 animate-[fade-up_0.7s_ease_both] text-sm font-medium tracking-wide text-neutral-400">
          Janus
        </p>
        <h1 className="max-w-3xl animate-[fade-up_0.8s_ease_0.05s_both] text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          Your identity. No single owner.
        </h1>
        <p className="mt-8 max-w-lg animate-[fade-up_0.8s_ease_0.12s_both] text-base leading-relaxed text-neutral-500 md:text-lg">
          A worldwide platform — sovereign, vendor-neutral, built so people and organizations
          keep hold of who they are online.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-8 animate-[fade-up_0.8s_ease_0.18s_both]">
          <a
            href={accountSignupUrl}
            className="group inline-flex items-center gap-3 text-sm font-medium tracking-wide"
          >
            <span className="border-b border-neutral-950 pb-0.5 transition-opacity group-hover:opacity-60">
              Create your account now and benefit from an ecosystem later
            </span>
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
          <Link
            href="/docs"
            className="text-sm font-medium tracking-wide text-neutral-400 transition-colors hover:text-neutral-950"
          >
            Guides
          </Link>
        </div>
      </section>

      <Separator className="bg-neutral-950/10" />

      <section className="relative">
        <div className="mx-auto grid w-full max-w-5xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.5fr] md:gap-20 md:px-10 md:py-28">
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-neutral-400">
              The idea
            </h2>
            <p className="mt-6 max-w-sm text-2xl font-medium leading-snug tracking-tight text-neutral-950 md:text-3xl">
              Belong everywhere. Belong to no one vendor.
            </p>
          </div>
          <ul className="flex flex-col">
            {pillars.map((pillar, index) => (
              <li
                key={pillar.title}
                className="group border-b border-neutral-950/10 py-6 first:border-t first:border-neutral-950/10"
              >
                <div className="flex items-baseline justify-between gap-6">
                  <p className="text-xl font-medium tracking-tight text-neutral-950 md:text-2xl">
                    {pillar.title}.
                  </p>
                  <span className="shrink-0 text-xs tabular-nums text-neutral-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-500">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Separator className="bg-neutral-950/10" />

      <section id="ecosystem" className="relative scroll-mt-24">
        <div className="mx-auto grid w-full max-w-5xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.5fr] md:gap-20 md:px-10 md:py-28">
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-neutral-400">
              Ecosystem
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-500">
              The open parts of Janus — home, seals, mail, shape, runtime, and memory.
            </p>
          </div>
          <ul className="flex flex-col">
            {ecosystem.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex flex-col gap-2 border-b border-neutral-950/10 py-6 transition-colors first:border-t first:border-neutral-950/10 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10"
                >
                  <div className="min-w-0">
                    <span className="text-2xl font-medium tracking-tight text-neutral-300 transition-colors duration-300 group-hover:text-neutral-950 md:text-3xl">
                      {item.title}.
                    </span>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400 transition-colors duration-300 group-hover:text-neutral-500">
                      {item.description}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs tabular-nums text-neutral-300 transition-colors duration-300 group-hover:text-neutral-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Separator className="bg-neutral-950/10" />

      <section className="relative">
        <div className="mx-auto grid w-full max-w-5xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.5fr] md:gap-20 md:px-10 md:py-28">
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-neutral-400">
              Held in the open
            </h2>
            <p className="mt-6 max-w-sm text-2xl font-medium leading-snug tracking-tight md:text-3xl">
              Nothing hidden about how Janus is run. Choices named. Trust earned in daylight.
            </p>
            <div className="mt-10 flex flex-wrap gap-8">
              <Link
                href="/governance"
                className="group inline-flex items-center gap-3 text-sm font-medium tracking-wide"
              >
                <span className="border-b border-neutral-950 pb-0.5 transition-opacity group-hover:opacity-60">
                  Governance
                </span>
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="https://github.com/janus-iam"
                className="text-sm font-medium tracking-wide text-neutral-400 transition-colors hover:text-neutral-950"
              >
                github.com/janus-iam
              </Link>
            </div>
          </div>
          <div>
            <div className="flex flex-col gap-4">
              <div className="flex items-end justify-between gap-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.28em] text-neutral-400">
                  Journal
                </h3>
                <Link
                  href="/blog"
                  className="text-sm font-medium tracking-wide text-neutral-400 transition-colors hover:text-neutral-950"
                >
                  All posts
                </Link>
              </div>
              <Separator className="bg-neutral-950/10" />
            </div>
            <ul className="flex flex-col">
              {posts.map((post) => {
                const parsed = Date.parse(post.data.pubDate ?? '');
                return (
                  <li key={post.url}>
                    <Link
                      href={post.url}
                      className="group flex flex-col gap-2 border-b border-neutral-950/10 py-6 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                    >
                      <p className="text-lg font-medium tracking-tight text-neutral-950 transition-opacity group-hover:opacity-60 md:text-xl">
                        {post.data.title}
                      </p>
                      {!Number.isNaN(parsed) && (
                        <time className="shrink-0 text-xs tabular-nums text-neutral-400">
                          {dateFormat.format(parsed)}
                        </time>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <Separator className="bg-neutral-950/10" />

      <section className="relative">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 md:flex-row md:items-end md:justify-between md:px-10 md:py-20">
          <div>
            <p className="text-[clamp(2.5rem,8vw,4.5rem)] font-semibold leading-none tracking-[-0.05em]">
              Look closer.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-500">
              Guides, public notes, and writing from the project — beside everything we keep open.
            </p>
          </div>
          <div className="flex flex-wrap gap-8">
            <Link
              href="/docs"
              className="group inline-flex items-center gap-3 text-sm font-medium tracking-wide"
            >
              <span className="border-b border-neutral-950 pb-0.5 transition-opacity group-hover:opacity-60">
                Read the guides
              </span>
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium tracking-wide text-neutral-400 transition-colors hover:text-neutral-950"
            >
              Read the journal
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fade-up {
          from {
            opacity: 0;
            transform: translateY(1.25rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
