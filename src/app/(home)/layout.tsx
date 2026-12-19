import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { HomeHeader } from '@/components/home-header';
import { baseOptions } from '@/lib/layout.shared';
import { domusUrl } from '@/lib/shared';

export default function Layout({ children }: LayoutProps<'/'>) {
  const base = baseOptions();

  return (
    <HomeLayout
      {...base}
      className="janus-home"
      nav={{
        ...base.nav,
        transparentMode: 'always',
      }}
      links={[
        ...(base.links ?? []),
        {
          text: 'Manage your account',
          url: domusUrl,
          external: true,
        },
      ]}
      slots={{
        header: HomeHeader,
      }}
    >
      {children}
    </HomeLayout>
  );
}
