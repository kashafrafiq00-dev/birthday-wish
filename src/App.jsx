import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Heart,
  Image as ImageIcon,
  Mail,
  Cake,
  Music,
  VolumeX,
  Sparkles,
  X,
  ChevronRight,
} from 'lucide-react';

// ==========================================
// YAHAN SE TUM APNI DETAILING CHANGE KAR SAKTI HO
// ==========================================
const BIRTHDAY_PERSON = '[Nouman]';

const PHOTOS = [
  { src: '/pic21.jpeg', caption: 'Mela cute bacha! 😘' },
  { src: '/pic22.jpeg', caption: 'Hamesha aise hi muskurate raho ✨' },
  { src: '/pic23.jpeg', caption: 'Ahaaan serious pose 👀' },
  { src: '/pic24.jpeg', caption: 'Meri favourite photo! 🥰' },
  { src: '/pic25.jpeg', caption: 'Areeeeee Jinaab Aaaap! 😚' },
];

const LETTER_LINES = [
  'Dear Bacha,',
  'Aaj ka din bohat special hai kyunke aaj mere chote se pyare se pookie se bache ka birthday h😚. Shukriya hamesha mera saath dene, meri baatein sunne aur itni khoobsurat memories banane ke liye🫂.',
  'Dua hai ke Allah apko hamesha khush, sehatmand aur kamyab rakhe. Apki zindagi ka har naya saal pichle se bhi zyada khoobsurat ho.Ameen❤️!',
  'Happy Birthday once again! 💖',
  '— Apki apni, [Kuku🤗]',
];
// ==========================================

// Built-in Happy Birthday Music Box Tune (No MP3 needed!)
const MELODY_NOTES = [
  [261.63, 0.3], [261.63, 0.15], [293.66, 0.45], [261.63, 0.45], [349.23, 0.45], [329.63, 0.9],
  [261.63, 0.3], [261.63, 0.15], [293.66, 0.45], [261.63, 0.45], [392.0, 0.45], [349.23, 0.9],
  [261.63, 0.3], [261.63, 0.15], [523.25, 0.45], [440.0, 0.45], [349.23, 0.45], [329.63, 0.45], [293.66, 0.9],
  [466.16, 0.3], [466.16, 0.15], [440.0, 0.45], [349.23, 0.45], [392.0, 0.45], [349.23, 1.0],
];

const fireConfetti = () => {
  confetti({
    particleCount: 100,
    spread: 80,
    origin: { y: 0.6 },
    colors: ['#f472b6', '#fbcfe8', '#fde68a', '#fb7185', '#ffffff'],
  });
};

function App() {
  const [page, setPage] = useState('home');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioCtxRef = useRef(null);
  const playingRef = useRef(false);
  const timerRef = useRef(null);

  const playNote = (freq, duration) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 2, ctx.currentTime);
    gain.gain.setValueAtTime(0.28, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  const loopMelody = (index = 0) => {
    if (!playingRef.current) return;
    const [freq, dur] = MELODY_NOTES[index];
    playNote(freq, dur);
    timerRef.current = setTimeout(() => {
      loopMelody((index + 1) % MELODY_NOTES.length);
    }, dur * 1000 + 80);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      playingRef.current = false;
      clearTimeout(timerRef.current);
      setIsPlaying(false);
    } else {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      playingRef.current = true;
      setIsPlaying(true);
      loopMelody(0);
    }
  };

  useEffect(() => {
    return () => {
      playingRef.current = false;
      clearTimeout(timerRef.current);
    };
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Heart },
    { id: 'gallery', label: 'Memories', icon: ImageIcon },
    { id: 'letter', label: 'Letter', icon: Mail },
    { id: 'cake', label: 'Surprise', icon: Cake },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-fuchsia-100 text-rose-950 font-sans">
      {/* Floating Background Elements */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {['💖', '✨', '🌸', '🎀', '💕', '🌷'].map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-30"
            initial={{ y: '105vh', x: `${10 + i * 16}vw` }}
            animate={{ y: '-10vh' }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              delay: i * 1.5,
              ease: 'linear',
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      {/* Music Control Button */}
      <button
        onClick={toggleMusic}
        className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md shadow-lg border border-pink-200 text-rose-600 text-sm font-semibold hover:bg-pink-50 transition cursor-pointer"
      >
        {isPlaying ? <Music className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
        {isPlaying ? 'Tune On' : 'Play Tune'}
      </button>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 pt-16 pb-28">
        <AnimatePresence mode="wait">
          {/* PAGE 1: HOME */}
          {page === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="max-w-xl w-full bg-white/75 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white p-8 md:p-10 text-center"
            >
              <motion.div
                animate={{ rotate: [0, -8, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="text-6xl mb-4"
              >
                🎀
              </motion.div>

              <p className="text-xs uppercase tracking-[0.25em] text-rose-400 font-semibold mb-2">
                A Little Birthday Surprise
              </p>

              <h1 className="text-4xl md:text-5xl font-extrabold text-rose-900 mb-3 leading-tight">
                Happy Birthday,
                <span className="block text-pink-500 mt-1">{BIRTHDAY_PERSON}!</span>
              </h1>

              <p className="text-rose-800/75 text-sm md:text-base mb-8 leading-relaxed">
                Tumhare liye ek choti si pyari si website banayi hai. Neeche button dbao aur saare pages explore karo ✨
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => {
                    fireConfetti();
                    if (!isPlaying) toggleMusic();
                    setPage('gallery');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 text-white font-semibold shadow-lg hover:shadow-pink-300/60 hover:scale-105 transition cursor-pointer"
                >
                  Open Surprise <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* PAGE 2: PHOTO GALLERY */}
          {page === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="max-w-4xl w-full text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-rose-900 mb-2">
                My Cutoooo Bachaaa😚 📸
              </h2>
              <p className="text-rose-700/70 text-sm mb-8">
                Kisi bhi photo par click kro 👀!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {PHOTOS.map((photo, idx) => (
                  <motion.div
                    key={photo.src}
                    whileHover={{ y: -8, rotate: idx % 2 === 0 ? -2 : 2 }}
                    onClick={() => setSelectedPhoto(photo)}
                    className="bg-white p-3 pb-5 rounded-2xl shadow-xl border border-pink-100 cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-pink-50">
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="mt-3 text-sm font-medium text-rose-700">{photo.caption}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* PAGE 3: SPECIAL LETTER */}
          {page === 'letter' && (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl w-full bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-pink-100 p-8 md:p-10"
            >
              <div className="flex items-center justify-center gap-2 text-pink-500 mb-6">
                <Sparkles className="w-5 h-5" />
                <h2 className="text-2xl md:text-3xl font-bold text-rose-900">
                  A Letter For You💌
                </h2>
                <Sparkles className="w-5 h-5" />
              </div>

              <div className="space-y-4 text-rose-900/85 text-base leading-relaxed">
                {LETTER_LINES.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className={i === 0 ? 'font-bold text-pink-600 text-lg' : i === LETTER_LINES.length - 1 ? 'font-semibold text-right pt-2 text-rose-700' : ''}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          )}

          {/* PAGE 4: INTERACTIVE CAKE */}
          {page === 'cake' && (
            <motion.div
              key="cake"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="max-w-lg w-full bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-pink-100 p-8 md:p-10 text-center"
            >
              <h2 className="text-3xl font-bold text-rose-900 mb-2">
                Make a Wish! 🎂
              </h2>
              <p className="text-rose-700/75 text-sm mb-8">
                Aankhein band karo, ek pyaari si wish mango, aur candle bujhao🤗!
              </p>

              <div className="flex justify-center gap-3 mb-2 text-2xl h-8">
                {!candlesBlown ? (
                  <>
                    <span className="animate-bounce">🔥</span>
                    <span className="animate-bounce delay-100">🔥</span>
                    <span className="animate-bounce delay-200">🔥</span>
                  </>
                ) : (
                  <span className="text-pink-500 text-sm font-semibold">✨ Wish Sent! ✨</span>
                )}
              </div>

              <div className="text-8xl mb-8 select-none">🎂</div>

              {!candlesBlown ? (
                <button
                  onClick={() => {
                    setCandlesBlown(true);
                    fireConfetti();
                    setTimeout(fireConfetti, 400);
                  }}
                  className="px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 text-white font-semibold shadow-lg hover:scale-105 transition cursor-pointer"
                >
                  Blow Candles & Celebrate 🎉
                </button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <p className="text-pink-600 font-bold text-lg">
                    May all your dreams come true, {BIRTHDAY_PERSON}! 💖
                  </p>
                  <button
                    onClick={() => setCandlesBlown(false)}
                    className="text-xs text-rose-400 underline cursor-pointer"
                  >
                    Light candles again
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Lightbox Modal for Photos */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-white p-4 rounded-3xl shadow-2xl"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute -top-3 -right-3 bg-rose-500 text-white p-2 rounded-full shadow-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                className="w-full max-h-[70vh] object-contain rounded-2xl bg-pink-50"
              />
              <p className="text-center mt-3 font-medium text-rose-800">{selectedPhoto.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bottom Navigation Bar */}
      <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 bg-white/85 backdrop-blur-xl px-3 py-2 rounded-full shadow-2xl border border-pink-200">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-md'
                  : 'text-rose-700 hover:bg-pink-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;