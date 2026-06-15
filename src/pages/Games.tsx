import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PageTransition } from "../components/PageTransition";
import { useLanguage } from "../contexts/LanguageContext";
import { Play, Maximize2, Minimize2, X, Tv, Power, Info } from "lucide-react";

export function Games() {
  const { t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEnlarged, setIsEnlarged] = useState(false);
  const [channel, setChannel] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const tvScreenRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 900, height: 600 });

  useEffect(() => {
    const el = tvScreenRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setDimensions({ width, height });
        }
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Cycle channels cosmetically
  const handleDialClick = () => {
    setChannel((prev) => (prev % 5) + 1);
  };

  const handleStartGame = () => {
    setIsPlaying(true);
  };

  const handleCloseGame = () => {
    setIsPlaying(false);
    setIsEnlarged(false);
  };

  return (
    <PageTransition>
      <div className="flex flex-col h-full overflow-y-auto p-6 md:p-12 lg:p-20 max-w-7xl mx-auto w-full relative">
        <header className="mb-12 text-center md:text-left">
          <h1 className="font-serif text-3xl md:text-5xl text-[var(--color-ink)] uppercase tracking-tight mb-4">
            {t("Interactive", "交互式")}<span className="text-blue-600 dark:text-blue-400 font-sans">.</span>
          </h1>
          <p className="font-body text-sm md:text-base max-w-2xl opacity-80 leading-relaxed mx-auto md:mx-0">
            {t(
              "Retro virtual systems and custom language exploration mini-games built with raw web techniques.",
              "基于原生 Web 技术构建的复古虚拟系统与自定义语言探索微游戏。"
            )}
          </p>
        </header>

        {/* Television Stand and Body */}
        <div className="flex-1 flex flex-col items-center justify-center py-6">
          <div className="relative w-full max-w-3xl">
            {/* Retro Antennas */}
            <div className="absolute -top-16 left-1/4 flex gap-8 pointer-events-none select-none z-0">
              <div 
                className="w-1 h-18 bg-[var(--color-ink)]/60 origin-bottom transform -rotate-15"
                style={{ clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)" }}
              ></div>
              <div 
                className="w-1 h-20 bg-[var(--color-ink)]/60 origin-bottom transform rotate-20"
                style={{ clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)" }}
              ></div>
            </div>

            {/* TV Main Cabinet (Direct Brutalist Right Angles, No Rounded Borders) */}
            <div 
              id="games-tv-cabinet"
              className="w-full bg-[var(--color-paper)] border-4 border-[var(--color-ink)] p-4 md:p-6 shadow-[8px_8px_0px_var(--color-ink)] flex flex-col md:flex-row gap-6 relative z-10"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Left Side: TV Screen */}
              <div className="flex-1 flex flex-col gap-3">
                <div 
                  ref={tvScreenRef}
                  className="relative aspect-video w-full bg-[#0a0a0c] border-2 border-[var(--color-ink)] overflow-hidden"
                >
                  
                  {/* Screen Content Wrapper */}
                  <div className="absolute inset-0 w-full h-full flex items-center justify-center">
                    {!isPlaying ? (
                      // Cover View
                      <div 
                        className="relative w-full h-full cursor-pointer overflow-hidden bg-gradient-to-br from-[#0c0c16] via-[#101026] to-[#04040a] flex flex-col items-center justify-center p-6 md:p-10 select-none text-center group/screen"
                        onClick={handleStartGame}
                      >
                        {/* Dimmed Background Map Image */}
                        <div className="absolute inset-0 w-full h-full opacity-25 filter grayscale contrast-115 group-hover/screen:opacity-35 transition-opacity duration-700">
                          <img 
                            src="/HalloWelt/Pics/1.png" 
                            alt="Hallo Welt Cover BG" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              // Fallback if cover image error
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        </div>

                        {/* Dark Vignette Wash to ensure high read contrast */}
                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/75 to-neutral-950/50 z-10"></div>

                        {/* Scanlines & Animated Noise static */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.35)_50%)] bg-[length:100%_4px] pointer-events-none z-20"></div>

                        {/* Animated Noise Static Glitch on Mouse Hover */}
                        <AnimatePresence>
                          {isHovered && (
                            <motion.div 
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 0.12 }}
                              exit={{ opacity: 0 }}
                              className="absolute inset-0 pointer-events-none mix-blend-screen overflow-hidden z-15"
                            >
                              <div 
                                className="absolute w-[200%] h-[200%] -top-[50%] -left-[50%]"
                                style={{
                                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                                  backgroundSize: '100px 100px',
                                  animation: 'static-noise-effect 0.1s steps(2) infinite'
                                }}
                              ></div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Text and Controls Content */}
                        <div className="relative z-30 flex flex-col items-center justify-center max-w-xl px-4">
                          <motion.h3 
                            initial={{ y: -8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.4 }}
                            className="font-serif text-xl md:text-2.5xl font-extrabold tracking-widest text-[#f5f5f3] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] mb-1"
                          >
                            Hallo Welt
                          </motion.h3>
                          
                          <motion.p 
                            initial={{ y: -4, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="font-mono text-[8px] uppercase tracking-[0.25em] text-blue-400 font-semibold mb-2.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                          >
                            {t("München Adventure", "慕尼黑大冒险")}
                          </motion.p>
                          
                          <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.95 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="font-sans text-[10px] md:text-xs text-neutral-300 leading-relaxed max-w-md md:max-w-lg mb-4 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                          >
                            {t(
                              "HalloWelt (German for \"Hello World\") is an interactive, exploration-based educational game designed to make learning German immersive and fun.",
                              "HalloWelt（德语意为“你好世界”）是一款交互式、探索型教育游戏，旨在让学习德语变得身临其境且充满乐趣。"
                            )}
                          </motion.p>

                          {/* Play Button - Smaller and placed directly below the text */}
                          <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStartGame();
                            }}
                            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white border-2 border-white flex items-center gap-1.5 shadow-[3px_3px_0px_#000] hover:shadow-[4px_4px_0px_#000] font-mono text-[9px] uppercase font-bold tracking-widest cursor-pointer transition-all z-40"
                          >
                            <Play className="w-3 h-3 fill-current text-white -mt-0.5" />
                            <span>{t("PLAY GAME", "开始游戏")}</span>
                          </motion.button>
                        </div>

                        {/* Monospace CRT Watermark */}
                        <div className="absolute bottom-2.5 left-2.5 font-mono text-[8px] text-[#ececeb]/40 tracking-wider uppercase z-20 pointer-events-none bg-neutral-900/40 px-1.5 py-0.5">
                          CH: {channel < 10 ? `0${channel}` : channel} // MULTI-SCAN
                        </div>
                      </div>
                    ) : (
                      // Live Game Frame View with dynamic responsive proportions down-scaling!
                      <div className="relative w-full h-full overflow-hidden bg-black flex items-center justify-center">
                        {(() => {
                          const virtualWidth = 900;
                          const scaleVal = dimensions.width ? dimensions.width / virtualWidth : 1;
                          const virtualHeight = dimensions.height / scaleVal;
                          return (
                            <iframe 
                              src="/HalloWelt/index.html" 
                              style={{
                                width: `${virtualWidth}px`,
                                height: `${virtualHeight}px`,
                                transform: `scale(${scaleVal})`,
                                transformOrigin: "top left",
                                border: "none",
                                background: "black",
                                position: "absolute",
                                left: 0,
                                top: 0,
                              }}
                              allow="autoplay; keyboard-effects;" 
                              title="Hallo Welt Munich Adventure Game"
                            />
                          );
                        })()}
                      </div>
                    )}
                  </div>

                  {/* Top-Right Control Buttons Floating Over TV Display (Direct Request: "右上角按钮可以放大或者关闭") */}
                  <div className="absolute top-3 right-3 z-40 flex items-center gap-2">
                    {/* ENLARGE / THEATER TOGGLE */}
                    <button 
                      onClick={() => setIsEnlarged(true)}
                      className="p-1.5 bg-neutral-900 text-neutral-300 border border-neutral-700 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                      title={t("Enlarge Screen", "放大屏幕")}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                    {/* CLOSE GAME FRAME (Restores Cover) */}
                    {isPlaying && (
                      <button 
                        onClick={handleCloseGame}
                        className="p-1.5 bg-red-950 text-red-350 border border-red-900 hover:text-red-200 hover:bg-red-900 transition-colors cursor-pointer"
                        title={t("Turn Off TV", "关闭游戏")}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Subtitle / Description bar */}
                <div className="font-mono text-[10px] uppercase text-[var(--color-ink-light)] flex justify-between items-center py-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 inline-block"></span>
                    <span>{t("Game Channel: München Adventure", "游戏频道: 慕尼黑大冒险")}</span>
                  </div>
                  <span>{t("Status: Online", "在线状态")}</span>
                </div>
              </div>

              {/* Right Side: Brutalist Physical Control Column */}
              <div id="games-control-panel" className="w-full md:w-56 flex-shrink-0 flex flex-col gap-6 justify-between border-t-2 md:border-t-0 md:border-l-2 border-[var(--color-ink)] pt-6 md:pt-0 md:pl-6">
                
                {/* Branding Block */}
                <div className="border border-[var(--color-ink)]/15 p-2.5 bg-[var(--color-ink)]/5 text-left">
                  <div className="font-mono text-[10px] tracking-wider text-[var(--color-ink-light)] font-bold uppercase">
                    SYS.MONITOR // CRT
                  </div>
                  <div className="font-serif text-base font-extrabold tracking-tight uppercase mt-0.5">
                    MÜNCHEN-80
                  </div>
                </div>

                {/* Rotary Channel Switch (Rotates on Click!) */}
                <div className="flex flex-col items-center gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-ink-light)]">
                    {t("Channel Select", "频道选择")}
                  </span>
                  <div 
                    onClick={handleDialClick}
                    className="w-16 h-16 bg-[var(--color-bg)] border-2 border-[var(--color-ink)] rounded-full flex items-center justify-center cursor-pointer select-none relative shadow-[2px_2px_0px_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_var(--color-ink)] hover:scale-102 transition-all duration-300"
                  >
                    {/* Rotating Dial Notch line */}
                    <div 
                      className="absolute w-1 h-6 bg-blue-600 dark:bg-blue-400 rounded-full origin-bottom"
                      style={{ 
                        transform: `rotate(${channel * 65}deg)`,
                        top: '4px',
                        transition: "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
                      }}
                    />
                    <div className="font-mono font-bold text-xs pointer-events-none mt-2">
                      CH {channel}
                    </div>
                  </div>
                </div>

                {/* Horizontal Speaker Grilles slits */}
                <div className="flex flex-col gap-1 w-full px-2" aria-hidden="true">
                  <div className="h-[2px] bg-[var(--color-ink)]/25 w-full"></div>
                  <div className="h-[2px] bg-[var(--color-ink)]/25 w-full"></div>
                  <div className="h-[2px] bg-[var(--color-ink)]/25 w-full"></div>
                  <div className="h-[2px] bg-[var(--color-ink)]/25 w-full"></div>
                  <div className="h-[2px] bg-[var(--color-ink)]/25 w-full"></div>
                  <div className="h-[2px] bg-[var(--color-ink)]/25 w-full"></div>
                  <div className="h-[2px] bg-[var(--color-ink)]/25 w-full"></div>
                </div>

                {/* Tactile Power Buttons and Blue Indicator Light (LED) */}
                <div className="flex justify-between items-center bg-[var(--color-ink)]/3 p-3 border border-[var(--color-ink)]/10">
                  <div className="flex items-center gap-2">
                    {/* Blue Square Signal Power LED - Request 1 & 9 */}
                    <span 
                      className={`w-3.5 h-3.5 bg-blue-600 dark:bg-blue-400 block border-2 border-black inline-block ${
                        isPlaying ? "animate-pulse" : "opacity-85"
                      }`}
                      style={{
                        boxShadow: "0 0 10px rgba(59, 130, 246, 0.8)"
                      }}
                    />
                    <span className="font-mono text-[8px] uppercase font-bold tracking-wider text-[var(--color-ink-light)]">
                      {isPlaying ? t("PWR: TRANSMIT", "信号: 活跃") : t("PWR: STANDBY", "信号: 待机")}
                    </span>
                  </div>

                  <button 
                    onClick={() => {
                      if (isPlaying) {
                        handleCloseGame();
                      } else {
                        handleStartGame();
                      }
                    }}
                    className={`p-1.5 border border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-bg)] transition-colors cursor-pointer flex items-center justify-center`}
                    title={isPlaying ? t("Power OFF", "关机") : t("Power ON", "开机")}
                  >
                    <Power className={`w-3.5 h-3.5 ${isPlaying ? "text-red-500 hover:text-white" : ""}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* TV Stand Legs */}
            <div className="w-full flex justify-between px-16 -mt-1 select-none pointer-events-none">
              <div className="w-2.5 h-6 bg-[var(--color-ink)] transform skew-x-12"></div>
              <div className="w-2.5 h-6 bg-[var(--color-ink)] transform -skew-x-12"></div>
            </div>
          </div>
        </div>

        {/* Quick Instructions list */}
        <section className="mt-8 border border-[var(--color-ink)]/15 bg-[var(--color-ink)]/3 p-4 text-left max-w-3xl mx-auto w-full">
          <header className="flex items-center gap-2 mb-2">
            <Info className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h2 className="font-mono text-xs uppercase font-bold tracking-wider text-[var(--color-ink)]">
              {t("System Terminal Guides", "系统终端使用指南")}
            </h2>
          </header>
          <ul className="font-mono text-[9px] md:text-[10px] text-[var(--color-ink-light)] space-y-1.5 list-none">
            <li className="flex gap-2">
              <span className="text-blue-600 dark:text-blue-400">■</span>
              <span>{t("Click on the television screen or power key to stream Munich Adventure directly inside the TV screen.", "点击电视机屏幕中央或电源开关，可在电视画面中直接启用《慕尼黑大冒险》小游戏。")}</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600 dark:text-blue-400">■</span>
              <span>{t("Click the top-right button to toggle absolute theater scale full screen for optimized controls.", "点击屏幕右上角放大按键，可切换至专属剧场大视窗模式以获取最佳操控体验。")}</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600 dark:text-blue-400">■</span>
              <span>{t("Controls inside map: WASD / Arrow Keys to roam, interaction key E to trigger translations and chats.", "游戏内部交互逻辑：使用键盘 WASD 或方向键移动，按下键 E 可与物品及 NPC 展开对话、查阅字典。")}</span>
            </li>
          </ul>
        </section>

        {/* Fullscreen / Theater-scale Overlay Mode - (Direct Request: "右上角按钮可以放大或者关闭") */}
        <AnimatePresence>
          {isEnlarged && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-[var(--color-bg)] flex flex-col p-4 md:p-8"
            >
              <div className="flex-1 flex flex-col bg-black border-4 border-[var(--color-ink)] relative">
                {/* Fullscreen Top Custom Menu Bar */}
                <div className="h-10 bg-[var(--color-bg)] text-[var(--color-ink)] border-b-2 border-[var(--color-ink)] px-4 flex justify-between items-center font-mono text-[10px] uppercase font-bold tracking-widest">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-blue-500 dark:bg-blue-400 shadow-[0_0_6px_rgba(59,130,246,0.8)] border border-black animate-pulse"></span>
                    <span>HALLO WELT // FULLSCREEN CINEMATIC FEED</span>
                  </div>
                  
                  {/* Control Bar inside Theater scale (Direct Request: "右上角可以放大或者关闭") */}
                  <div className="flex items-center gap-1.5">
                    {/* SHRINK BACK TO SMALL TELEVISION */}
                    <button 
                      onClick={() => setIsEnlarged(false)}
                      className="p-1 border border-[var(--color-ink)] bg-[var(--color-bg)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-bg)] cursor-pointer transition-colors"
                      title={t("Restore to TV Frame", "恢复到电视框")}
                    >
                      <Minimize2 className="w-3.5 h-3.5" />
                    </button>
                    {/* CLOSE EXITS THE WHOLE FRAME */}
                    <button 
                      onClick={handleCloseGame}
                      className="p-1 border border-red-600 bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white cursor-pointer transition-colors ml-1"
                      title={t("Close Game", "关闭游戏")}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Simulated Game screen wrapper */}
                <div className="flex-1 relative bg-[#09090b]">
                  <iframe 
                    src="/HalloWelt/index.html" 
                    className="absolute inset-0 w-full h-full border-none" 
                    allow="autoplay; keyboard;" 
                    title="Hallo Welt Fullscreen Adventure Game"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
