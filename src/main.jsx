import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Music2, VolumeX, Gift, Lock, Heart, X, Play, Pause, Sparkles, ArrowRight, TreePine, Snowflake, Bell, CandyCane, Star, Cookie, Flame, WandSparkles, MoonStar, PartyPopper, CircleDashed, Cherry } from 'lucide-react';
import './styles.css';
import './entry.css';

// EDITA AQUÍ LOS REGALOS. Puedes usar type: 'text', 'image' o 'video'.
// Para imágenes/vídeos, coloca los archivos en public/regalos/ y escribe, por ejemplo,
// media: '/regalos/foto-01.jpg' o media: '/regalos/video-01.mp4'.
const gifts = [
  { day: 1, title: 'Vela aromática', type: 'text', message: 'Para llenar tus ratitos de calma con un aroma bonito. ❤️' },
  { day: 2, title: 'Taza bonita', type: 'text', message: 'Una taza nueva para acompañar tus bebidas favoritas.' },
  { day: 3, title: 'Producto de skincare', type: 'text', message: 'Un pequeño mimo para tu rutina de cuidado.' },
  { day: 4, title: 'Chocolate especial', type: 'text', message: 'Algo dulce para disfrutar sin ninguna prisa.' },
  { day: 5, title: 'Carta escrita a mano', type: 'text', message: 'Unas palabras mías para que puedas guardarlas siempre.' },
  { day: 6, title: 'Pendiente', type: 'text', message: 'Esta sorpresa queda pendiente de elegir. ❤️' },
  { day: 7, title: 'Calcetines calentitos', type: 'text', message: 'Para que tengas los pies calentitos en los días fríos.' },
  { day: 8, title: 'Diadema para skincare', type: 'text', message: 'Un accesorio suave para tus momentos de skincare.' },
  { day: 9, title: 'Pinza bonita para el pelo', type: 'text', message: 'Una pinza nueva para tus peinados de cada día.' },
  { day: 10, title: 'Foto vuestra impresa', type: 'text', message: 'Un recuerdo nuestro para tener cerquita.' },
  { day: 11, title: 'Bomba de baño o sales relajantes', type: 'text', message: 'Un baño tranquilo para descansar y desconectar.' },
  { day: 12, title: 'Manta calentita', type: 'text', message: 'Para acurrucarnos juntos cuando haga frío.' },
  { day: 13, title: 'Caja de bombones', type: 'text', message: 'Una cajita para compartir... o no. 🍫' },
  { day: 14, title: 'Entrada para el cine', type: 'text', message: 'Una cita de cine para disfrutar juntos.' },
  { day: 15, title: 'Otra chocolatina', type: 'text', message: 'Porque un poquito más de chocolate siempre viene bien.' },
  { day: 16, title: 'Peluche pequeño', type: 'text', message: 'Un compañero blandito para los días de sofá.' },
  { day: 17, title: 'Libreta pequeña para apuntar cosas', type: 'text', message: 'Para anotar ideas, planes y todos nuestros recuerdos.' },
  { day: 18, title: 'Cena romántica juntos', type: 'text', message: 'Una cena para compartir una noche especial.' },
  { day: 19, title: 'Vale por un masaje', type: 'text', message: 'Canjeable por un masaje relajante hecho con mucho cariño.' },
  { day: 20, title: 'Chocolate caliente en Copenhague — propuesta', type: 'text', message: 'Propuesta: tomar un chocolate caliente juntos en Copenhague. ☕' },
  { day: 21, title: 'Vale para elegir vuestro próximo plan — propuesta', type: 'text', message: 'Propuesta: tú eliges nuestro próximo plan y lo hacemos juntos.' },
  { day: 22, title: 'Ramo de rosas', type: 'text', message: 'Un ramo para recordarte lo mucho que te quiero.' },
  { day: 23, title: 'Pendiente', type: 'text', message: 'Esta sorpresa queda pendiente de elegir. ❤️' },
  { day: 24, title: 'Calendario personalizado de 2027 con fotos vuestras', type: 'text', message: 'Un calendario lleno de fotos y recuerdos nuestros para acompañarte todo el año.' }
];
const holidayIcons = [TreePine, Snowflake, Bell, CandyCane, Gift, Star, Cookie, Flame, WandSparkles, MoonStar, PartyPopper, CircleDashed, Cherry, Heart];

const PREVIEW_MODE = import.meta.env.VITE_PREVIEW_MODE === 'true';
const STORAGE_KEY = 'adviento-regalos-abiertos-v1';

function getMadridToday() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}`;
}

function startBackgroundMusic() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return null;

  const audioContext = new AudioContextConstructor();
  const masterGain = audioContext.createGain();
  const echo = audioContext.createDelay(1.5);
  const echoGain = audioContext.createGain();
  echo.delayTime.value = 0.38;
  echoGain.gain.value = 0.16;
  masterGain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(0.22, audioContext.currentTime + 0.7);
  masterGain.connect(audioContext.destination);
  echo.connect(echoGain);
  echoGain.connect(masterGain);

  const melody = [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 0, 587.33, 698.46, 880, 1046.5, 880, 698.46, 587.33, 0];
  let step = 0;
  let timer;

  const playBell = (frequency, startAt) => {
    [[1, 0.08], [2.01, 0.018], [3.92, 0.007]].forEach(([partial, volume]) => {
      const oscillator = audioContext.createOscillator();
      const envelope = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency * partial, startAt);
      envelope.gain.setValueAtTime(0.0001, startAt);
      envelope.gain.exponentialRampToValueAtTime(volume, startAt + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + 1.7);
      oscillator.connect(envelope);
      envelope.connect(masterGain);
      envelope.connect(echo);
      oscillator.start(startAt);
      oscillator.stop(startAt + 1.75);
    });
  };

  const playStep = () => {
    const startAt = audioContext.currentTime + 0.03;
    if (melody[step]) playBell(melody[step], startAt);
    step = (step + 1) % melody.length;
    timer = window.setTimeout(playStep, 620);
  };

  audioContext.resume();
  playStep();
  return () => {
    window.clearTimeout(timer);
    masterGain.gain.setTargetAtTime(0.0001, audioContext.currentTime, 0.08);
    window.setTimeout(() => audioContext.close(), 350);
  };
}

function Snow() {
  const flakes = useMemo(() => Array.from({ length: 48 }, (_, i) => ({ id: i, left: `${(i * 37) % 100}%`, delay: `${(i * 0.73) % 12}s`, duration: `${9 + (i % 9)}s`, size: `${2 + (i % 4)}px`, opacity: 0.25 + (i % 6) * 0.1 })), []);
  return <div className="snow" aria-hidden="true">{flakes.map(f => <i key={f.id} style={{ left: f.left, animationDelay: f.delay, animationDuration: f.duration, width: f.size, height: f.size, opacity: f.opacity }} />)}</div>;
}

function EntryScreen({ isOpening, onEnter, onAnimationEnd }) {
  return <main className="entry-screen">
    <Snow />
    <section className={`entry-scene ${isOpening ? 'is-entering' : ''}`} onAnimationEnd={event => { if (event.target === event.currentTarget) onAnimationEnd(); }}>
      <div className="entry-copy">
        <div className="entry-eyebrow"><Sparkles size={13}/> UN REGALO PARA TI <Sparkles size={13}/></div>
        <h1 className="entry-title">MIMI</h1>
        <p>Nuestras primeras Navidades juntas merecen un recuerdo especial.</p>
      </div>
      <div className="entry-frame">
        <div className="entry-portal" aria-hidden="true"><span>✦</span></div>
        <button className={`entry-door ${isOpening ? 'is-open' : ''}`} type="button" onClick={onEnter} disabled={isOpening} aria-label="Abrir la puerta y entrar al calendario">
          <span className="entry-door-inlay" aria-hidden="true"><span className="door-panel door-panel-bottom"/></span>
          <span className="entry-garland" aria-hidden="true"><i/><i/><i/><i/><i/><i/><b/><b/></span>
          <span className="entry-wreath" aria-hidden="true"><i className="wreath-bauble bauble-red"/><i className="wreath-bauble bauble-gold"/><i className="wreath-bauble bauble-red wreath-bauble-low"/><i className="wreath-bow"/></span>
          <span className="entry-door-handle" aria-hidden="true"/>
          <span className="entry-door-label">ENTRAR <ArrowRight size={15}/></span>
        </button>
      </div>
      <div className="entry-caption">24 DÍAS <span>✦</span> 24 SORPRESAS</div>
    </section>
  </main>;
}

function App() {
  const [entered, setEntered] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [opened, setOpened] = useState(() => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; } });
  const [selected, setSelected] = useState(null);
  const [musicOn, setMusicOn] = useState(false);
  const musicStopRef = useRef(null);
  const [previewDay, setPreviewDay] = useState(1);
  const today = getMadridToday();
  const currentDay = (() => {
    const [y, m, d] = today.split('-').map(Number);
    if (y !== 2026 || m !== 12) return m < 12 || y < 2026 ? 0 : 25;
    return d;
  })();
  const effectiveDay = PREVIEW_MODE ? previewDay : currentDay;
  const unlockedCount = Math.max(0, Math.min(24, effectiveDay));

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(opened)); }, [opened]);
  useEffect(() => () => { musicStopRef.current?.(); }, []);

  const toggleMusic = () => {
    if (musicStopRef.current) {
      musicStopRef.current();
      musicStopRef.current = null;
      setMusicOn(false);
      return;
    }
    musicStopRef.current = startBackgroundMusic();
    setMusicOn(Boolean(musicStopRef.current));
  };

  const enterCalendar = () => {
    if (!musicStopRef.current) {
      musicStopRef.current = startBackgroundMusic();
      setMusicOn(Boolean(musicStopRef.current));
    }
    setIsOpening(true);
  };

  const openGift = (gift) => {
    if (PREVIEW_MODE || gift.day <= effectiveDay) {
      setSelected(gift);
      setOpened(prev => prev.includes(gift.day) ? prev : [...prev, gift.day]);
    }
  };

  const dateMessage = currentDay === 0
    ? 'La primera sorpresa se desbloquea el 1 de diciembre.'
    : currentDay > 24 ? '¡Ya puedes disfrutar de los 24 regalos!' : `Hoy se abre la sorpresa del ${currentDay} de diciembre.`;

  if (!entered) return <EntryScreen isOpening={isOpening} onEnter={enterCalendar} onAnimationEnd={() => setEntered(true)} />;

  return <main className="page calendar-arrival">
    <Snow />
    <div className="glow glow-one" /><div className="glow glow-two" />
    <header className="topbar"><div className="brand"><span className="brand-mark">✳</span><span>UN DICIEMBRE ESPECIAL</span></div>
      <button className="music-button" onClick={toggleMusic} aria-label={musicOn ? 'Desactivar música' : 'Activar música'}>{musicOn ? <VolumeX size={17}/> : <Music2 size={17}/>}<span>{musicOn ? 'Silenciar' : 'Música'}</span></button>
    </header>

    <section className="hero">
      <div className="eyebrow"><Sparkles size={13}/> HECHO CON MUCHO AMOR <Sparkles size={13}/></div>
      <h1>MIMI</h1>
      <p className="intro" style={{ maxWidth: '460px', textAlign: 'center' }}>Al ser nuestras primeras Navidades, quería hacerte algo especial. Por eso he creado este calendario personalizado. Cada día podrás abrir una puerta y encontrar un regalito dentro. Te quiero mucho.</p>
      <div className="hero-rule"><span>❧</span></div>
      <div className="date-note"><span className="date-dot" />{dateMessage}</div>
    </section>

    <section className="calendar-wrap" aria-label="Calendario de Adviento">
      <div className="calendar-heading"><span>EL CALENDARIO</span><span className="counter">{opened.length} / 24 descubiertos</span></div>
      <div className="progress"><span style={{ width: `${Math.min(100, opened.length / 24 * 100)}%` }} /></div>
      <div className="grid-calendar">
        {gifts.map((gift) => {
          const isUnlocked = gift.day <= effectiveDay;
          const isOpened = opened.includes(gift.day);
          const DayIcon = holidayIcons[(gift.day - 1) % holidayIcons.length];
          return <button key={gift.day} className={`door ${isUnlocked ? 'unlocked' : 'locked'} ${isOpened ? 'was-opened' : ''} day-${gift.day % 4}`} onClick={() => openGift(gift)} aria-label={isUnlocked ? `Abrir regalo del día ${gift.day}` : `Día ${gift.day}, bloqueado`}>
            <span className="door-number">{String(gift.day).padStart(2, '0')}</span>
            <span className="door-bow" aria-hidden="true"><i/><i/><b/></span>
            <DayIcon className="door-icon" size={34} strokeWidth={1.6}/>
            {!isUnlocked && <Lock className="door-lock-badge" size={12} strokeWidth={2}/ >}
            {isOpened && <span className="opened-mark">♥</span>}
            <span className="door-bottom">{isOpened ? 'ABIERTO' : isUnlocked ? 'DESCUBRIR' : 'PRÓXIMAMENTE'}</span>
          </button>;
        })}
      </div>
      <p className="calendar-hint"><Lock size={13}/> Los días futuros se irán desbloqueando poco a poco. No vale hacer trampas 😉</p>
    </section>

    <footer className="footer"><Heart size={13} fill="currentColor"/><span>Con todo mi cariño, para ti.</span><Heart size={13} fill="currentColor"/></footer>

    {PREVIEW_MODE && <div className="preview-bar"><span>Vista previa</span><input aria-label="Día de vista previa" type="range" min="1" max="24" value={previewDay} onChange={e => setPreviewDay(Number(e.target.value))}/><b>Día {previewDay}</b></div>}

    {selected && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setSelected(null); }}>
      <article className="gift-modal">
        <button className="close-modal" onClick={() => setSelected(null)} aria-label="Cerrar"><X size={20}/></button>
        <div className="modal-sparkle">✦</div><div className="modal-kicker">TU SORPRESA DEL DÍA</div>
        <div className="modal-day">{String(selected.day).padStart(2, '0')}</div>
        <h2>{selected.title}</h2>
        {selected.type === 'image' && selected.media && <img className="gift-media" src={selected.media} alt="Tu recuerdo"/>}
        {selected.type === 'video' && selected.media && <video className="gift-media" src={selected.media} controls playsInline/>}
        {selected.type === 'text' && <p className="gift-message">{selected.message}</p>}
        {selected.type !== 'text' && selected.message && <p className="gift-message">{selected.message}</p>}
        <div className="modal-heart">♥</div><button className="done-button" onClick={() => setSelected(null)}>Guardar este momento</button>
      </article>
    </div>}

  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
