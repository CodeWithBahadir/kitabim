import React from "react";
import { Link } from "react-router-dom";
import Topbar from "./components/Topbar";
import Footer from "./components/Footer";


function HomeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-5.5H9.5V21H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  );
}
function OpenBookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
      <path strokeWidth="1.8" strokeLinecap="round" d="M3 6.5A3.5 3.5 0 0 1 6.5 3H12v15H6.5A3.5 3.5 0 0 0 3 21.5V6.5Z" />
      <path strokeWidth="1.8" strokeLinecap="round" d="M21 6.5A3.5 3.5 0 0 0 17.5 3H12v15h5.5A3.5 3.5 0 0 1 21 21.5V6.5Z" />
    </svg>
  );
}
function HeadphonesIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
      <path strokeWidth="1.8" strokeLinecap="round" d="M4 13v3a3 3 0 0 0 3 3h1v-7H7a3 3 0 0 0-3 3Zm16 0v3a3 3 0 0 1-3 3h-1v-7h1a3 3 0 0 1 3 3Z" />
      <path strokeWidth="1.8" strokeLinecap="round" d="M12 4a8 8 0 0 0-8 8v1h2v-1a6 6 0 1 1 12 0v1h2v-1a8 8 0 0 0-8-8Z" />
    </svg>
  );
}
function SparklesIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 4 4 1.8-4 1.8L12 15l-1.8-4L6 8.8l4-1.8L12 3Z" />
      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M18 12l.9 2 2 .9-2 .9L18 18l-.9-2-2-.9 2-.9.9-2Z" />
    </svg>
  );
}
function FlameIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 3s4 3.6 4 7.7S13.6 19 12 19s-4-3-4-8.3S12 3 12 3Z" />
      <path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M6.5 13.5a5.5 5.5 0 1 0 11 0" />
    </svg>
  );
}
function MicIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" {...props}>
      <rect x="9" y="3" width="6" height="10" rx="3" strokeWidth="1.8" />
      <path strokeWidth="1.8" strokeLinecap="round" d="M5 11a7 7 0 1 0 14 0M12 21v-3" />
    </svg>
  );
}


const MENU = [
  { title: "Ana Səhifə", path: "/", Icon: HomeIcon },
  { title: "Kitablar", path: "/kitablar", Icon: OpenBookIcon },
  { title: "Audio kitablar", path: "/audio", Icon: HeadphonesIcon },
  { title: "Yeniliklər", path: "/new", Icon: SparklesIcon },
  { title: "Ən yaxşı kitablar", path: "/best", Icon: FlameIcon },
  { title: "Ən yaxşı audiokitablar", path: "/best-audio", Icon: MicIcon },
];


const NEW_BOOKS = [
  { id: 1, title: "Uşaq Aləmi", tone: "blue", slug: "usag-alemi" },
  { id: 2, title: "Macəra Yolçusu", tone: "green", slug: "macera-yolcusu" },
  { id: 3, title: "Dənizin Oğulları", tone: "cyan", slug: "denizin-ogullari" },
  { id: 4, title: "Kiçik Qəhrəman", tone: "amber", slug: "kicik-qehreman" },
  { id: 5, title: "Gənc Şair", tone: "purple", slug: "genc-sair" },
  { id: 6, title: "Atanın Məsləhəti", tone: "indigo", slug: "atanin-mesleheti" },
];

const POPULAR_BOOKS = [
  { id: 11, title: "Dədə və Oğul", tone: "slate", slug: "dede-ve-ogul" },
  { id: 12, title: "Balaca Oğlanın Arzusu", tone: "emerald", slug: "balaca-oglanin-arzusu" },
  { id: 13, title: "Kişinin Yolu", tone: "orange", slug: "kisinin-yolu" },
  { id: 14, title: "Uşaq Macərası", tone: "rose", slug: "usag-macerası" },
];


export default function App() {
  return (
    <div className="min-h-screen bg-reading-animated transition-all duration-1000">

      <Topbar />

      <Hero />

      <main className="max-w-6xl mx-auto px-4">
        <Section title="Ən yeni kitablar" tone="indigo">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {NEW_BOOKS.map((b) => (
              <BookCard key={b.id} title={b.title} tone={b.tone} to={`/pdf/${b.id}`} />

            ))}
          </div>
        </Section>

        <div className="h-12" />

        <Section title="Populyar Kitablar" tone="amber">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {POPULAR_BOOKS.map((b) => (
              <BookCard key={b.id} title={b.title} tone={b.tone} to={`/pdf/${b.id}`} />

            ))}
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}


function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Bookaz — oxuyun və dinləyin
        </h1>
        <p className="mt-3 md:mt-4 text-base md:text-lg text-white/90">
          Seçilmiş kitablar və daha çoxu.
        </p>
      </div>
      <div className="h-6 bg-gradient-to-b from-transparent to-slate-50" />
    </section>
  );
}


function Section({ title, children, tone = "indigo" }) {
  const bgMap = {
    indigo: "sec-indigo",
    amber: "sec-amber",
  };
  const titleColor = tone === "amber" ? "text-orange-700" : "text-indigo-700";

  return (
    <section
      className={`
        my-10 rounded-2xl ring-1 ring-black/5
        section-animated ${bgMap[tone]}
      `}
    >
      <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
        <h2 className={`text-xl md:text-2xl font-bold mb-5 ${titleColor}`}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}


function BookCard({ title, tone = "blue", to = "#" }) {
  const cover =
    {
      blue: "from-blue-400 to-blue-700",
      green: "from-green-400 to-emerald-700",
      cyan: "from-cyan-400 to-sky-700",
      amber: "from-amber-400 to-orange-600",
      purple: "from-violet-400 to-purple-700",
      slate: "from-slate-400 to-slate-700",
      indigo: "from-indigo-400 to-indigo-700",
      orange: "from-orange-400 to-red-600",
      emerald: "from-emerald-400 to-emerald-700",
      rose: "from-rose-400 to-rose-700",
    }[tone] || "from-indigo-400 to-indigo-700";

  return (
    <Link
      to={to}
      aria-label={`${title} kitab detalı`}
      className="w-full group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-xl"
    >
      <div className="[perspective:1000px]">
        <div
          className={`
            relative book-3d book-shine book-edge
            aspect-[5/7] rounded-xl overflow-hidden
            bg-gradient-to-br ${cover}
            shadow-lg transition-all duration-500
            group-hover:shadow-2xl
            motion-reduce:transform-none
          `}
        >
          <div className="book-paper rounded-lg" />
          <div className="relative z-10 grid place-items-center h-full">
            <div className="w-10 h-12 bg-white rounded-sm shadow-inner relative">
              <div className="absolute left-0 top-0 h-full w-1.5 bg-gray-200" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 text-sm font-semibold text-gray-800 text-center group-hover:text-indigo-700 transition-colors">
        {title}
      </div>
    </Link>
  );
}
