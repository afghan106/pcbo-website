import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css';

import Nav from './components/navigation/Nav';
import Footer from './components/Footer';
import { useLanguage } from './i18n/LanguageContext';

// Route-level code splitting: each page loads only when it is opened.
const Home = lazy(() => import('./pages/home/Home'));
const Background = lazy(() => import('./pages/background/Background'));
const About = lazy(() => import('./pages/about/About'));
const Services = lazy(() => import('./pages/services/Services'));
const ContactPage = lazy(() => import('./pages/contact/Contact'));

function useRevealOnScroll(pathname) {
  useEffect(() => {
    document.documentElement.classList.add('reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    const watch = (root) => {
      root.querySelectorAll?.('[data-reveal]:not(.is-visible)').forEach((el) => observer.observe(el));
    };
    watch(document);
    // Lazy-loaded pages render after navigation, so watch for new sections too.
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            if (node.matches?.('[data-reveal]')) observer.observe(node);
            watch(node);
          }
        });
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); mutations.disconnect(); };
  }, [pathname]);
}

function App() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  useRevealOnScroll(pathname);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);

  return (
    <>
      <Nav />
      <main key={pathname} className="page-enter">
        <Suspense
          fallback={
            <div className="route-loading d-flex align-items-center justify-content-center" role="status" aria-label={t.common.loading}>
              <div className="spinner-border text-primary" aria-hidden="true" />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/background" element={<Background />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
