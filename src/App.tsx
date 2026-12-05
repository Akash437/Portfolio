import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Work from './pages/Work';
import Art from './pages/Art';
import Playground from './pages/Playground';
import About from './pages/About';
import ProjectPage from './pages/ProjectPage';
import { site } from './site';

function ScrollOnNavigation() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (pathname === '/' && hash === '#contact' && site.sections.contact) {
      document.getElementById('contact')?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollOnNavigation />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="work" element={site.sections.work ? <Work /> : <Navigate to="/" replace />} />
          <Route path="art" element={site.sections.art ? <Art /> : <Navigate to="/" replace />} />
          <Route path="playground" element={site.sections.playground ? <Playground /> : <Navigate to="/" replace />} />
          <Route path="about" element={site.sections.about ? <About /> : <Navigate to="/" replace />} />
          <Route path="contact" element={<Navigate to={site.sections.contact ? '/#contact' : '/'} replace />} />
          <Route path="p/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
