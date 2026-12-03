import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/visit", { method: "POST" })
      .then((r) => (r.headers.get("content-type")?.includes("application/json") ? r.json() : null))
      .then((d) => d?.success && setCount(d.count))
      .catch(() => {});
  }, []);

  const link = "t-label link-line hover:text-[var(--color-ink)] transition-colors";

  return (
    <footer className="page-pad border-t border-[var(--color-line)] py-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="t-h3">Zeyu Chen</p>
          <p className="t-label mt-1">{t("AI researcher · Hackathon builder · Photographer", "AI 研究员 · 黑客松开发者 · 摄影师")}</p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <a className={link} href="mailto:chenzeyu114@gmail.com">Email</a>
          <a className={link} href="https://github.com/ZeyuuuChen" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className={link} href="https://www.linkedin.com/in/zeyu-c-359041271" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className={link} href="https://scholar.google.com/citations?user=6TxMnK4AAAAJ&hl" target="_blank" rel="noopener noreferrer">Scholar</a>
        </div>
      </div>
      <div className="mt-10 flex items-center justify-between">
        <span className="t-label">© {new Date().getFullYear()}</span>
        {count !== null && (
          <Link to="/admin-stats" className="t-label">{count.toString().padStart(6, "0")}</Link>
        )}
      </div>
    </footer>
  );
}
