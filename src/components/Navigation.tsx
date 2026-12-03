import { NavLink } from "react-router-dom";
import { Mail, Linkedin, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { VisitorCounter } from "./VisitorCounter";

export function Navigation() {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  
  const links = [
    { path: "/", label: t("Home", "主页") },
    { path: "/education", label: t("Education", "教育") },
    { path: "/research", label: t("Research", "研究") },
    { path: "/portfolio", label: t("Portfolio", "作品集") },
    { path: "/hackathons", label: t("Hackathons", "黑客松") },
    { path: "/games", label: t("Games", "游戏") },
  ];

  const [eyeState, setEyeState] = useState("normal");
  const [phrase, setPhrase] = useState("");
  const [showBubble, setShowBubble] = useState(false);

  const phrases = [
    "你好! (Nǐ Hǎo)",
    "Beep boop!",
    "Bonjour! ",
    "Processing...",
    "こんにちは! (Hi!)",
    "Wow!",
    "Ciao!",
    "Oi!Oi!",
    "¡Hola! ",
    "안녕하세요! (Hi!)",
    "Exploring...",
    "Hallo! ",
    "مرحبا! ",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const states = ["normal", "blink", "lookLeft", "lookRight", "happy", "surprised"];
      const randomState = states[Math.floor(Math.random() * states.length)];
      setEyeState(randomState);
      
      // Randomly show a speech bubble
      if (Math.random() > 0.6 && !showBubble) {
        setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
        setShowBubble(true);
        setTimeout(() => setShowBubble(false), 2000);
      }
      
      // Return to normal after a short duration if it's a blink or expression
      if (randomState !== "normal") {
        setTimeout(() => setEyeState("normal"), 800);
      }
    }, 3000); // Change state every 3 seconds

    return () => clearInterval(interval);
  }, [showBubble]);

  const getEyeAnimation = (isLeft: boolean) => {
    switch (eyeState) {
      case "blink":
        return { scaleY: 0.1, transition: { duration: 0.1, yoyo: 1 } };
      case "lookLeft":
        return { x: -4, transition: { duration: 0.3 } };
      case "lookRight":
        return { x: 4, transition: { duration: 0.3 } };
      case "happy":
        return { scaleY: 0.5, y: -2, borderRadius: "50% 50% 0 0", transition: { duration: 0.2 } };
      case "surprised":
        return { scale: 1.5, transition: { duration: 0.2 } };
      default:
        return { x: 0, y: 0, scale: 1, scaleY: 1, borderRadius: "50%", transition: { duration: 0.3 } };
    }
  };

  return (
    <nav className="flex flex-row md:flex-col h-full py-6 px-6 md:py-12 md:px-12 items-center md:items-start relative">
      <div className="md:mb-24 text-left flex flex-col items-start gap-1 relative">
        <NavLink 
          to="/" 
          className="font-display font-extrabold tracking-tighter text-2xl md:text-3xl uppercase text-[var(--color-ink)] hover:opacity-80 transition-opacity"
        >
          ZEYU<span className="text-blue-600 dark:text-blue-400">.</span>
        </NavLink>
        <span className="font-mono text-[9px] tracking-widest text-zinc-400 dark:text-zinc-600 block uppercase">
          WORKSPACE
        </span>
      </div>

      {/* Mobile Theme Toggle */}
      <div className="md:hidden ml-4">
        <button 
          onClick={toggleTheme}
          className="p-2 text-zinc-400 hover:text-[var(--color-ink)] transition-all duration-300 cursor-pointer"
          title={theme === "light" ? "Dark Mode" : "Light Mode"}
        >
          {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
      </div>

      <ul className="flex flex-row md:flex-col gap-6 md:gap-8 ml-auto md:ml-0 overflow-x-auto md:overflow-visible items-center md:items-start w-full md:w-auto">
        {links.map((link) => (
          <li key={link.path} className="flex-shrink-0">
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `block font-serif uppercase tracking-widest transition-all duration-300 origin-left ${
                  isActive
                    ? "text-[var(--color-ink)] font-bold text-sm md:text-base border-b-2 border-[var(--color-ink)] pb-1"
                    : "text-zinc-400 text-xs md:text-sm hover:scale-105 hover:text-[var(--color-ink)]"
                }`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Social Links & Robot - Bottom Left */}
      <div className="flex flex-col items-center md:items-start gap-5 fixed md:absolute bottom-8 left-6 md:bottom-12 md:left-12 z-50">
        {/* Social Links - Hidden on mobile to avoid covering content */}
        <div className="hidden md:flex flex-col gap-5">
          <button 
            onClick={toggleTheme}
            className="text-zinc-400 hover:text-[var(--color-ink)] hover:scale-110 transition-all duration-300 cursor-pointer"
            title={theme === "light" ? "Dark Mode" : "Light Mode"}
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          <a href="mailto:chenzeyu114@gmail.com" className="text-zinc-400 hover:text-[var(--color-ink)] hover:scale-110 transition-all duration-300" title="Email">
            <Mail className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/zeyu-c-359041271" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[var(--color-ink)] hover:scale-110 transition-all duration-300" title="LinkedIn">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        {/* Animated Robot Eyes - Always visible, placed below icons on desktop */}
        <div className="relative">
          <div className="flex gap-2 items-center justify-center w-10 h-6 bg-[var(--color-ink)] rounded-full px-2 shadow-inner border border-zinc-500/10">
            <motion.div 
              className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"
              animate={getEyeAnimation(true)}
              style={{ boxShadow: theme === "dark" ? "0 0 6px rgba(96, 165, 250, 0.9)" : "0 0 6px rgba(37, 99, 235, 0.9)" }}
            />
            <motion.div 
              className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"
              animate={getEyeAnimation(false)}
              style={{ boxShadow: theme === "dark" ? "0 0 6px rgba(96, 165, 250, 0.9)" : "0 0 6px rgba(37, 99, 235, 0.9)" }}
            />
          </div>
          
          {/* Speech Bubble */}
          <AnimatePresence>
            {showBubble && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.8 }}
                className="absolute left-[120%] top-[-10px] bg-[var(--color-paper)]/90 backdrop-blur-sm px-3 py-1.5 rounded-2xl rounded-bl-none shadow-sm border border-[var(--color-ink)]/20 text-[10px] font-mono whitespace-nowrap z-10 text-[var(--color-ink)]"
              >
                {phrase}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <VisitorCounter />
      </div>
    </nav>
  );
}
