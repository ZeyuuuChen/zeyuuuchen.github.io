import { useEffect } from "react";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Home } from "./pages/Home";
import { Research } from "./pages/Research";
import { Portfolio } from "./pages/Portfolio";
import { Education } from "./pages/Education";
import { Games } from "./pages/Games";
import { Hackathons } from "./pages/Hackathons";
import { Stats } from "./pages/Stats";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<Education />} />
        <Route path="/research" element={<Research />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/hackathons" element={<Hackathons />} />
        <Route path="/games" element={<Games />} />
        <Route path="/admin-stats" element={<Stats />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen bg-[var(--color-bg)] font-body text-[var(--color-ink)] transition-colors duration-500">
            <Navigation />
            <main className="pt-16">
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}
