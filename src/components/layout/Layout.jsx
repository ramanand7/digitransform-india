// src/components/layout/Layout.jsx
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from '../ui/ScrollProgress';
import ScrollToTop from '../ui/ScrollToTop';
import ExitIntent from '../ui/ExitIntent';
import LeadMagnet from '../ui/LeadMagnet';

const Layout = ({ children }) => {
  const { pathname } = useLocation();

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main role="main">{children}</main>
      <Footer />
      <ScrollToTop />
      <ExitIntent />
      {isHome && <LeadMagnet />}
    </>
  );
};

export default Layout;
