import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { HomeHeader } from '@/components/home-header';
import { baseOptions } from '@/lib/layout.shared';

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
      slots={{
        header: HomeHeader,
      }}
    >
      {children}
    </HomeLayout>
  );
}
