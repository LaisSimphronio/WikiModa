import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home/Home';
import Quiz from './pages/Quiz/Quiz';
import StylePage from './pages/Style/StylePage';
import HistoryPage from './pages/History/HistoryPage';
import BrasilidadesPage from './pages/Brasilidades/BrasilidadesPage';
import AboutPage from './pages/About/AboutPage';

/** Volta ao topo a cada troca de página, ou rola até a seção quando o link tem #âncora. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    // Espera o palco medir a altura da página antes de rolar.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        // No celular o cabeçalho fica fixo no topo: desconta a altura dele.
        const header = document.querySelector('.header');
        const fixed = header && getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - fixed - 24 });
        else window.scrollTo(0, 0);
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/estilos/:id" element={<StylePage />} />
        <Route path="/historia" element={<HistoryPage />} />
        <Route path="/brasilidades" element={<BrasilidadesPage />} />
        <Route path="/sobre" element={<AboutPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
