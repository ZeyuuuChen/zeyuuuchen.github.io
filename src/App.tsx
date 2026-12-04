import { useEffect } from "react";
import { HashRouter as Router, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { LanguageProvider } from "./contexts/LanguageContext";
import { Curtain, ScrollReset, TopBar, toneFor } from "./components/Shell";
import { Cursor } from "./components/Cursor";
import { Sfx } from "./components/Sfx";
import { Home } from "./pages/Home";
import { Academic } from "./pages/Academic";
import { Lab } from "./pages/Lab";
import { Life } from "./pages/Life";
import { Stats } from "./pages/Stats";

function Routed() {
  const location = useLocation();
  const tone = toneFor(location.pathname);

  // Overscroll and the browser chrome follow the section tone.
  useEffect(() => {
    document.documentElement.dataset.tone = tone;
    document.documentElement.classList.remove("dark", "light");
  }, [tone]);

  return (
    <div data-tone={tone} className={`min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-700`}>
      <TopBar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/academic" element={<Academic />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/life" element={<Life />} />
          <Route path="/admin-stats" element={<Stats />} />
          {/* Old addresses keep working */}
          <Route path="/research" element={<Navigate to="/academic" replace />} />
          <Route path="/education" element={<Navigate to="/academic" replace />} />
          <Route path="/hackathons" element={<Navigate to="/lab" replace />} />
          <Route path="/games" element={<Navigate to="/lab" replace />} />
          <Route path="/portfolio" element={<Navigate to="/life" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      <Curtain />
      <Cursor />
      <Sfx />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollReset />
        <Routed />
      </Router>
    </LanguageProvider>
  );
}
