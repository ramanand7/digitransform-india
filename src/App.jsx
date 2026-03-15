// src/App.jsx
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import './styles/global.css';

const Home     = lazy(() => import('./pages/Home'));
const Work     = lazy(() => import('./pages/Work'));
const Contact  = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
  <div style={{
    position: 'fixed', inset: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: '#0f2a5e', zIndex: 9999,
  }}>
    <div style={{
      width: 44, height: 44,
      border: '3px solid rgba(255,255,255,0.15)',
      borderTopColor: '#f5820d',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

// IMPORTANT: This must match your exact GitHub repository name
// If your repo is: github.com/john/digitransform-india  →  keep as "digitransform-india"
// If your repo has a different name, change "digitransform-india" below to match it
const REPO_NAME = 'digitransform-india';

const App = () => (
  <BrowserRouter basename={`/${REPO_NAME}`}>
    <Suspense fallback={<PageLoader />}>
      <Layout>
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/work"    element={<Work />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*"        element={<NotFound />} />
        </Routes>
      </Layout>
    </Suspense>
  </BrowserRouter>
);

export default App;
