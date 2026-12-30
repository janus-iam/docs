// Paths are relative to the directory containing the docs repository.
// READMEs always come from each repository's default branch (GitHub resolves HEAD).
export const readmeProjects = [
  { slug: 'identicon', directory: 'identicons', repository: 'identicons' },
  { slug: 'domus', directory: 'domus', repository: 'domus' },
  { slug: 'container', directory: 'container', repository: 'container' },
  { slug: 'kac', directory: 'kac', repository: 'kac' },
] as const;
