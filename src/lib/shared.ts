import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Janus';
export const docsRoute = '/docs';

/** Live Domus account portal. */
export const domusUrl = 'https://domus.getjanus.eu';
/** Domus Keycloak sign-in, which creates the local account on first success. */
export const accountSignupUrl = `${domusUrl}/auth/keycloak/redirect`;
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'janus-iam',
  repo: 'docs',
  branch: 'main',
};

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
