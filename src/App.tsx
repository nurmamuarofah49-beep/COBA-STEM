import { useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Atom, BookOpen, CheckCircle2, ChevronRight,
  ClipboardList, FlaskConical, GraduationCap, Hammer, Home, Lightbulb,
  Menu, Microscope, Play, RotateCcw, Sparkles, Target, Trophy, X
} from 'lucide-react';
import './App.css';

type Activity = {
  id: string;
  title: string;
  category: string;
  time: string;
  level: string;
  description: string;
  question: string;
  materials: string[];
  steps: string[];
  concept: string;
  challenge: string;
  choices: string[];
  answer: number;
  explanation: string;
  icon: typeof Atom;
  color: string;
};

const activities: Activity[] = [
  {
    id: 'bridge', title: 'Jembatan Kertas', category: 'Rekayasa', time: '20 menit', level: 'Mudah',
    description: 'Temukan bentuk lipatan kertas yang mampu menopang beban paling banyak.',
    question: 'Bentuk lipatan manakah yang membuat kertas lebih kuat?',
    materials: ['3 lembar kertas bekas', '2 tumpukan buku sebagai penyangga', 'Beberapa koin atau penghapus kecil'],
    steps: ['Letakkan dua tumpukan buku dengan jarak sekitar 15 cm.', 'Bentangkan kertas pertama secara datar di antara kedua tumpukan.', 'Tambahkan koin satu per satu dan catat jumlahnya.', 'Lipat kertas kedua seperti akordeon, lalu ulangi pengujian.', 'Buat bentuk lipatan ketiga dan bandingkan hasilnya.'],
    concept: 'Bentuk struktur memengaruhi kekuatan. Lipatan dapat membuat kertas lebih kaku karena membantu menyebarkan beban.',
    challenge: 'Rancang jembatan kertas yang mampu menopang beban terbanyak dengan hanya menggunakan satu lembar kertas.',
    choices: ['Kertas datar tanpa lipatan', 'Kertas dilipat seperti akordeon', 'Kertas diremas menjadi bola'],
    answer: 1, explanation: 'Lipatan akordeon membentuk rusuk-rusuk yang meningkatkan kekakuan kertas dan membantu mendistribusikan beban.',
    icon: Hammer, color: 'orange'
  },
  {
    id: 'parachute', title: 'Parasut Mini', category: 'Sains & Matematika', time: '25 menit', level: 'Mudah',
    description: 'Amati bagaimana luas permukaan memengaruhi waktu jatuh sebuah parasut.',
    question: 'Apa yang terjadi jika luas permukaan parasut diperbesar?',
    materials: ['Kertas tisu atau plastik tipis', 'Benang', 'Selotip', 'Benda kecil yang ringan sebagai beban'],
    steps: ['Buat dua parasut dengan ukuran berbeda.', 'Pasang empat utas benang pada setiap sudut parasut.', 'Ikat benang pada beban yang sama.', 'Jatuhkan dari ketinggian yang aman dan sama.', 'Ulangi tiga kali, lalu bandingkan waktu jatuhnya.'],
    concept: 'Hambatan udara bekerja berlawanan arah dengan gerak jatuh. Luas permukaan parasut yang lebih besar umumnya menghasilkan hambatan udara lebih besar.',
    challenge: 'Buat parasut yang membuat beban turun paling lambat. Pastikan beban dan ketinggian awal sama.',
    choices: ['Memperkecil permukaan parasut', 'Memperbesar permukaan parasut', 'Menghilangkan benang parasut'],
    answer: 1, explanation: 'Permukaan yang lebih luas umumnya menangkap lebih banyak aliran udara sehingga hambatan udara meningkat.',
    icon: Atom, color: 'blue'
  },
  {
    id: 'filter', title: 'Model Penyaring Air', category: 'Teknologi', time: '30 menit', level: 'Sedang',
    description: 'Pelajari cara kerja beberapa lapisan bahan dalam menyaring partikel dari air keruh.',
    question: 'Mengapa penyaring menggunakan beberapa lapisan bahan?',
    materials: ['Botol plastik bekas yang sudah dipotong oleh pendamping dewasa', 'Kapas atau kain bersih', 'Pasir bersih', 'Kerikil bersih', 'Wadah penampung'],
    steps: ['Susun kapas atau kain pada bagian leher botol.', 'Tambahkan pasir bersih dan kerikil sebagai lapisan berbeda.', 'Letakkan wadah penampung di bawah penyaring.', 'Tuangkan air simulasi keruh secara perlahan.', 'Amati perubahan kejernihan dan catat hasilnya.'],
    concept: 'Penyaringan fisik memisahkan sebagian partikel berdasarkan ukuran. Setiap lapisan dapat menahan partikel dengan ukuran berbeda.',
    challenge: 'Ubah urutan lapisan dan amati susunan mana yang menghasilkan air tampak paling jernih.',
    choices: ['Agar setiap lapisan menahan partikel berbeda', 'Agar air berubah menjadi air minum', 'Agar semua partikel larut'],
    answer: 0, explanation: 'Lapisan dengan ukuran bahan berbeda membantu menahan partikel dengan ukuran berbeda. Air hasil percobaan tidak boleh diminum karena belum tentu aman.',
    icon: FlaskConical, color: 'green'
  }
];

const principles = [
  { letter: 'S', title: 'Science', text: 'Mengamati gejala dan memahami konsep sains.', color: 'blue' },
  { letter: 'T', title: 'Technology', text: 'Memanfaatkan alat dan teknologi sederhana.', color: 'purple' },
  { letter: 'E', title: 'Engineering', text: 'Merancang, menguji, dan memperbaiki solusi.', color: 'orange' },
  { letter: 'M', title: 'Mathematics', text: 'Mengukur, menghitung, dan membandingkan data.', color: 'green' }
];

function App() {
  const [page, setPage] = useState<'home' | 'activities' | 'about'>('home');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [answer, setAnswer] = useState<number | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = activities.find((item) => item.id === activeId) ?? null;
  const progress = useMemo(() => Math.round((completed.length / activities.length) * 100), [completed]);

  const openActivity = (id: string) => {
    setActiveId(id); setStep(0); setCheckedSteps([]); setAnswer(null); setPage('activities'); setMenuOpen(false);
  };
  const goHome = () => { setActiveId(null); setPage('home'); setMenuOpen(false); };
  const finishActivity = () => {
    if (active && !completed.includes(active.id)) setCompleted((old) => [...old, active.id]);
    setStep(5);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={goHome} aria-label="Kembali ke beranda">
          <span className="brand-mark"><Atom size={23} /></span>
          <span><strong>Ruang STEM</strong><small>Belajar · Mencoba · Berkarya</small></span>
        </button>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <button className={page === 'home' && !active ? 'nav-link active' : 'nav-link'} onClick={goHome}><Home size={17}/> Beranda</button>
          <button className={page === 'activities' ? 'nav-link active' : 'nav-link'} onClick={() => {setPage('activities'); setActiveId(null); setMenuOpen(false);}}><FlaskConical size={17}/> Aktivitas</button>
          <button className={page === 'about' ? 'nav-link active' : 'nav-link'} onClick={() => {setPage('about'); setActiveId(null); setMenuOpen(false);}}><BookOpen size={17}/> Tentang STEM</button>
        </nav>
        <div className="top-progress"><span>{completed.length}/{activities.length} selesai</span><div className="progress-track"><i style={{width: progress + '%'}} /></div></div>
      </header>

      {active ? (
        <main className="lesson-wrap">
          <button className="back-link" onClick={() => {setActiveId(null); setStep(0);}}><ArrowLeft size={17}/> Kembali ke aktivitas</button>
          <div className="lesson-heading">
            <div><span className="eyebrow">{active.category} · {active.time}</span><h1>{active.title}</h1><p>{active.description}</p></div>
            <div className={'lesson-icon ' + active.color}><active.icon size={36}/></div>
          </div>
          <div className="lesson-progress"><div className="progress-track"><i style={{width: (step === 5 ? 100 : (step + 1) * 20) + '%'}} /></div><span>Bagian {Math.min(step + 1, 5)} dari 5</span></div>
          {step === 0 && <section className="lesson-card"><span className="step-label">01 · PERTANYAAN PEMANTIK</span><h2>{active.question}</h2><p className="muted">Pikirkan dugaanmu sebelum mulai. Tidak harus langsung benar—yang penting berani mencoba dan mengamati.</p><button className="primary-btn" onClick={() => setStep(1)}>Mulai eksplorasi <ArrowRight size={18}/></button></section>}
          {step === 1 && <section className="lesson-card"><span className="step-label">02 · SIAPKAN ALAT DAN BAHAN</span><h2>Apa yang dibutuhkan?</h2><div className="material-list">{active.materials.map((m, i) => <div className="material-item" key={i}><CheckCircle2 size={18}/>{m}</div>)}</div><div className="note-box"><Lightbulb size={19}/><span>Gunakan bahan sederhana yang tersedia. Minta pendampingan guru untuk alat atau kegiatan yang memerlukan bantuan orang dewasa.</span></div><button className="primary-btn" onClick={() => setStep(2)}>Lanjut ke langkah kerja <ArrowRight size={18}/></button></section>}
          {step === 2 && <section className="lesson-card"><span className="step-label">03 · LANGKAH PERCOBAAN</span><h2>Ayo lakukan satu per satu</h2><div className="step-list">{active.steps.map((s, i) => <button className={checkedSteps.includes(i) ? 'task-step checked' : 'task-step'} key={i} onClick={() => setCheckedSteps((old) => old.includes(i) ? old.filter(x => x !== i) : [...old, i])}><span className="task-number">{checkedSteps.includes(i) ? <CheckCircle2 size={20}/> : i + 1}</span><span>{s}</span></button>)}</div><p className="muted small">{checkedSteps.length} dari {active.steps.length} langkah ditandai selesai.</p><button className="primary-btn" disabled={checkedSteps.length !== active.steps.length} onClick={() => setStep(3)}>Saya sudah mencoba <ArrowRight size={18}/></button></section>}
          {step === 3 && <section className="lesson-card"><span className="step-label">04 · AMATI DAN ANALISIS</span><h2>Apa yang kamu temukan?</h2><div className="concept-box"><Microscope size={22}/><div><strong>Konsep STEM</strong><p>{active.concept}</p></div></div><div className="challenge-box"><Target size={22}/><div><strong>Tantangan kecil</strong><p>{active.challenge}</p></div></div><p className="muted">Diskusikan hasil pengamatan dengan teman atau guru. Catat data percobaan di buku kerja.</p><button className="primary-btn" onClick={() => setStep(4)}>Uji pemahaman <ArrowRight size={18}/></button></section>}
          {step === 4 && <section className="lesson-card"><span className="step-label">05 · CEK PEMAHAMAN</span><h2>{active.question}</h2><div className="answer-list">{active.choices.map((choice, i) => <button key={i} className={answer === i ? 'answer-option selected' : 'answer-option'} onClick={() => setAnswer(i)}><span>{String.fromCharCode(65 + i)}</span>{choice}</button>)}</div>{answer !== null && <div className={answer === active.answer ? 'feedback correct' : 'feedback'}>{answer === active.answer ? 'Tepat! ' : 'Belum tepat. '}{active.explanation}</div>}<button className="primary-btn" disabled={answer === null} onClick={finishActivity}>Selesaikan aktivitas <Trophy size={18}/></button></section>}
          {step === 5 && <section className="lesson-card finish-card"><div className="trophy"><Trophy size={38}/></div><span className="eyebrow">HEBAT, PENJELAJAH STEM!</span><h2>Aktivitas selesai</h2><p>Kamu sudah belajar dengan cara mengamati, mencoba, dan menarik kesimpulan. Itulah semangat STEM!</p><div className="finish-actions"><button className="primary-btn" onClick={() => {setActiveId(null); setPage('activities');}}>Pilih aktivitas lain <ArrowRight size={18}/></button><button className="secondary-btn" onClick={goHome}>Kembali ke beranda</button></div></section>}
        </main>
      ) : page === 'about' ? (
        <main className="content-wrap"><section className="page-intro"><span className="eyebrow">BELAJAR TERPADU</span><h1>Mengenal pendekatan STEM</h1><p>STEM menghubungkan empat bidang ilmu untuk membantu murid memahami masalah dan merancang solusi melalui pengalaman nyata.</p></section><div className="stem-grid">{principles.map((p) => <article className="stem-card" key={p.letter}><span className={'stem-letter ' + p.color}>{p.letter}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}</div><section className="five-m"><div className="five-m-icon"><Sparkles size={26}/></div><div><span className="eyebrow">PRINSIP PEMBELAJARAN</span><h2>5M: mudah, murah, menyenangkan, menarik, dan mudah dipraktikkan.</h2><p>Media belajar dirancang agar murid dapat langsung mencoba, bereksperimen, dan berdiskusi—termasuk melalui PID atau layar interaktif di kelas.</p></div></section></main>
      ) : page === 'activities' ? (
        <main className="content-wrap"><section className="page-intro compact"><span className="eyebrow">LABORATORIUM MINI</span><h1>Pilih tantanganmu</h1><p>Mulai dari bahan sederhana. Ikuti langkah, amati hasil, lalu uji pemahamanmu.</p></section><div className="activity-grid">{activities.map((item) => <ActivityCard key={item.id} item={item} completed={completed.includes(item.id)} onClick={() => openActivity(item.id)} />)}</div></main>
      ) : (
        <main>
          <section className="hero">
            <div className="hero-copy"><span className="hero-pill"><Sparkles size={15}/> MEDIA PEMBELAJARAN INTERAKTIF STEM</span><h1>Belajar STEM.<br/><em>Coba langsung!</em></h1><p>Temukan sains di sekitar kita melalui percobaan sederhana, tantangan kreatif, dan pengalaman belajar yang menyenangkan.</p><div className="hero-actions"><button className="primary-btn" onClick={() => setPage('activities')}>Mulai belajar <ArrowRight size={18}/></button><button className="text-btn" onClick={() => setPage('about')}>Kenali STEM <ChevronRight size={18}/></button></div><div className="hero-stats"><div><strong>3</strong><span>Aktivitas praktik</span></div><div><strong>4</strong><span>Unsur STEM</span></div><div><strong>5M</strong><span>Prinsip belajar</span></div></div></div>
            <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="science-illustration"><div className="flask-glow"><FlaskConical size={100} strokeWidth={1.2}/></div><span className="float-chip chip-one"><Atom size={22}/></span><span className="float-chip chip-two"><Lightbulb size={21}/></span><span className="float-chip chip-three"><Microscope size={21}/></span><span className="spark spark-one">✦</span><span className="spark spark-two">✧</span></div><div className="art-caption"><span className="caption-dot"/> Eksplorasi · Eksperimen · Kreasi</div></div>
          </section>
          <section className="content-wrap home-section"><div className="section-heading"><div><span className="eyebrow">MULAI DARI SINI</span><h2>Aktivitas pilihan</h2></div><button className="text-btn" onClick={() => setPage('activities')}>Lihat semua <ArrowRight size={17}/></button></div><div className="activity-grid">{activities.map((item) => <ActivityCard key={item.id} item={item} completed={completed.includes(item.id)} onClick={() => openActivity(item.id)} />)}</div></section>
          <section className="five-m-banner"><div className="banner-icon"><GraduationCap size={30}/></div><div><span className="eyebrow">BELAJAR YANG BERMAKNA</span><h2>Mudah dilakukan, dekat dengan kehidupan.</h2><p>Gunakan bahan sekitar, ajak murid berpikir, lalu beri kesempatan untuk mencoba langsung.</p></div><button className="secondary-btn" onClick={() => setPage('about')}>Pelajari pendekatan STEM <ArrowRight size={17}/></button></section>
        </main>
      )}
      <footer className="footer"><div className="footer-brand"><span className="brand-mark small-mark"><Atom size={18}/></span><strong>Ruang STEM</strong></div><span>Media belajar interaktif · Belajar dengan mencoba</span><span>Dirancang untuk laptop, HP, dan layar interaktif (PID)</span></footer>
    </div>
  );
}

function ActivityCard({ item, completed, onClick }: { item: Activity; completed: boolean; onClick: () => void }) {
  const Icon = item.icon;
  return <article className="activity-card"><div className={'activity-visual ' + item.color}><span className="activity-icon"><Icon size={30}/></span><span className="activity-category">{item.category}</span>{completed && <span className="done-tag"><CheckCircle2 size={14}/> Selesai</span>}</div><div className="activity-body"><div className="activity-meta"><span>{item.time}</span><span>•</span><span>{item.level}</span></div><h3>{item.title}</h3><p>{item.description}</p><button className="card-link" onClick={onClick}>{completed ? 'Ulangi aktivitas' : 'Mulai aktivitas'} <ArrowRight size={16}/></button></div></article>;
}

export default App;
