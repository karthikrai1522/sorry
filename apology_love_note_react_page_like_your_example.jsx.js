import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Music2, Pause, ArrowRight } from "lucide-react";

const NAME = "KuchuPuchu"; 
const SUBTITLE = "Mujhe maaf kar do… dil se sorry bol raha hoon 💔";
const PRIMARY = "from-pink-500 via-rose-500 to-fuchsia-500";
const DATE_NOTE = "Since 2025-09-07";

export default function ApologyLanding() {
  return (
    <div className="min-h-screen w-full bg-gray-950 text-white relative overflow-hidden">
      <BG />
      <Hearts count={18} />
      <main className="relative z-10 max-w-4xl mx-auto px-6 py-10 md:py-16">
        <Header />
        <Hero />
        <MessageCard />
        <Note />
        <Footer />
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="flex items-center justify-between mb-8 md:mb-12">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-rose-500 shadow-lg shadow-fuchsia-500/30">
          <Sparkles className="h-5 w-5" />
        </span>
        <div className="leading-tight">
          <p className="text-xs uppercase tracking-widest text-white/60">for</p>
          <p className="text-lg font-semibold">{NAME}</p>
        </div>
      </div>
      <small className="text-white/60 hidden sm:block">{DATE_NOTE}</small>
    </header>
  );
}

function Hero() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null as HTMLAudioElement | null);

  return (
    <section className="relative grid md:grid-cols-5 gap-6 md:gap-8 items-center mb-10 md:mb-16">
      <div className="md:col-span-3">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-black tracking-tight"
        >
          Sorry, <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-rose-300">{NAME}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mt-4 md:mt-5 text-base md:text-lg text-white/80 max-w-2xl"
        >
          {SUBTITLE}
        </motion.p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              const el = document.getElementById("reasons");
              el?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border border-white/15 hover:border-white/25 font-medium"
          >
            Meri baat suno
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            onClick={() => setPlaying(v => !v)}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 border border-white/10 hover:border-white/20 ${
              playing ? "bg-white/10" : "bg-transparent"
            }`}
            aria-label="Toggle music"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Music2 className="h-4 w-4" />}
            {playing ? "Pause" : "Play"}
          </button>
        </div>

        <audio
          ref={audioRef}
          src="data:audio/mp3;base64,//uQZAAAAAAAAAAAAAAAAAAAA..." 
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="md:col-span-2"
      >
        <div className="relative rounded-3xl p-1 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="rounded-[22px] p-6 bg-gradient-to-br from-gray-900/80 to-gray-900/40">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-fuchsia-500">
                <Heart className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm uppercase tracking-widest text-white/60">Vaada</p>
                <p className="text-base font-semibold">Main sudhar jaunga</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-white/80 list-disc list-inside">
              <li>Zyada sununga, kam bolunga.</li>
              <li>Patience rakhoonga, gussa kam karunga.</li>
              <li>Tumhari feelings ko respect karunga.</li>
              <li>Pyaar actions se dikhaya karunga.</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function MessageCard() {
  const reasons = [
    "Main ne bina soche react kar diya.",
    "Main tumhe granted le liya—galti thi.",
    "Meri baatein tumhe hurt kar gayi.",
    "Tum deserve better ho, aur main sudharunga.",
  ];

  return (
    <section id="reasons" className="mb-14">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-gray-900/60 to-gray-900/30 p-6 md:p-8 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-widest text-white/60">Meri galtiyan</p>
        <h2 className="text-2xl md:text-3xl font-bold mt-1">Dil se sorry</h2>
        <ol className="mt-4 space-y-3 list-decimal list-inside text-white/85">
          {reasons.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Note() {
  return (
    <section className="mb-16">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 p-6 md:p-10 bg-white/5">
        <h3 className="text-xl md:text-2xl font-semibold">Please come back, {NAME} 🙏</h3>
        <p className="mt-2 text-white/80 max-w-2xl">
          Main tumhe kho kar samjha ki tum meri zindagi ka sabse important hissa ho. Dil se sorry bol
          raha hoon… please wapas aa jao. 💖
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pb-6 text-center text-xs text-white/60">
      <p>
        Made with ❤️ & patience. <span className="hidden sm:inline">Bas tumhare liye.</span>
      </p>
    </footer>
  );
}

function BG() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
      <div className="absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-30 bg-gradient-to-br from-fuchsia-500/60 to-rose-500/60" />
      <div className="absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-25 bg-gradient-to-tr from-purple-500/60 to-pink-500/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,.10),rgba(0,0,0,0))]" />
      <Grid />
    </div>
  );
}

function Grid() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="white" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

function Hearts({ count = 16 }: { count?: number }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 22,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 8,
        opacity: 0.2 + Math.random() * 0.4,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "-10%", opacity: h.opacity }}
          transition={{ duration: h.duration, delay: h.delay, repeat: Infinity, ease: "easeOut" }}
          className="absolute"
          style={{ left: `${h.left}%` }}
        >
          <Heart className="drop-shadow-lg" style={{ width: h.size, height: h.size }} />
        </motion.div>
      ))}
    </div>
  );
}
