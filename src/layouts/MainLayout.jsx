import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/layout/Header';
import Navigation from '../components/layout/Navigation';
import Footer from '../components/layout/Footer';
import ScrollToTop from '../components/common/ScrollToTop';
import SeoHead from '../components/common/SeoHead';
import { useLanguage } from '../hooks/useLanguage';
import { resolveStaticRouteSeo } from '../data/seo';

function RouteSeo() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const seo = resolveStaticRouteSeo(pathname, language);
  return seo ? <SeoHead {...seo} /> : null;
}

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC]">
      <RouteSeo />
      <Header />
      <Navigation />
      <main className="flex-1">{children || <Outlet />}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
