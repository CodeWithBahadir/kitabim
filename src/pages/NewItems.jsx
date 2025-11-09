import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";


const TONES = [
    "from-indigo-300 to-indigo-700",
    "from-sky-300 to-sky-600",
    "from-emerald-300 to-emerald-600",
    "from-cyan-300 to-blue-700",
    "from-amber-300 to-orange-600",
    "from-violet-300 to-purple-700",
    "from-rose-300 to-rose-600",
    "from-slate-300 to-slate-700",
    "from-orange-300 to-red-600",
];


function makeNine(seed = 0) {
    const names = [
        "Ulduz Tozu",
        "Gizli Sözlər",
        "Sakit Liman",
        "Qırmızı Yol",
        "Yanğın Səsi",
        "Köhnə Nağıl",
        "Dərin Səs",
        "Axşam Nəğməsi",
        "Göy Tunel",
    ];
    return Array.from({ length: 9 }).map((_, i) => ({
        id: `${seed}-${i}`,
        title: names[(i + seed) % names.length],
        tone: TONES[i % TONES.length],
    }));
}


const PACKS = Array.from({ length: 6 }).map((_, idx) => ({
    id: idx + 1,
    author: [
        "Aleksey Qonçarov",
        "Fyodor Dostoyevski",
        "John Kehoe",
        "Karlos Ruiz Safon",
        "Susan Cain",
        "Charles Duhigg",
    ][idx % 6],
    rating: [4.6, 4.6, 4.4, 4.3, 4.5, 4.4][idx % 6],
    free: [true, false, true, false, true, false][idx % 6],
    books: makeNine(idx),
}));


function Section({ title, children, tone = "indigo" }) {
    const bgMap = { indigo: "sec-indigo", amber: "sec-amber" };
    const titleColor = tone === "amber" ? "text-orange-700" : "text-indigo-700";
    return (
        <section className={`my-10 rounded-2xl ring-1 ring-black/5 section-animated ${bgMap[tone]}`}>
            <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
                <h2 className={`text-xl md:text-2xl font-bold mb-5 ${titleColor}`}>{title}</h2>
                {children}
            </div>
        </section>
    );
}


function MiniCover({ title, tone, onClick }) {
    return (
        <button type="button" onClick={onClick} className="group shrink-0 text-left">
            <div
                className={`
          relative overflow-hidden rounded-lg
          h-28 w-24 md:h-32 md:w-28
          bg-gradient-to-br ${tone}
          shadow-sm hover:shadow-md transition-all duration-500
          group-hover:-translate-y-[2px]
        `}
            >

                <div className="absolute inset-0 rounded-lg ring-1 ring-black/10" />

                <div
                    className="absolute inset-0 opacity-[.12]
                        bg-[linear-gradient(0deg,rgba(255,255,255,0.9)_1px,transparent_1px)]
                        bg-[size:10px_10px]"
                />
            </div>


            <div
                className="mt-2 text-sm font-semibold text-gray-800 text-center
                      group-hover:text-indigo-700 transition-colors line-clamp-2"
            >
                {title}
            </div>
        </button>
    );
}

function PackCard({ data, onOpen }) {
    const [nine, setNine] = useState(data.books);
    const rotate = () => setNine((arr) => (arr.length ? [...arr.slice(1), arr[0]] : arr));

    return (
        <article className="rounded-2xl bg-white border border-black/5 shadow-sm hover:shadow-md transition p-4 md:p-5 overflow-hidden">
            <div className="flex items-stretch gap-4">

                <div className="min-w-0 flex-1 overflow-x-auto no-scrollbar pr-1">
                    <div className="flex gap-3">
                        {nine.map((b) => (
                            <div className="flex-none" key={b.id}>
                                <MiniCover title={b.title} tone={b.tone} onClick={() => onOpen(b.title)} />
                            </div>
                        ))}
                    </div>
                </div>


                <div className="w-[300px] shrink-0 min-w-[260px]">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <h3 className="text-[17px] md:text-lg font-semibold leading-snug truncate">
                                {data.title}
                            </h3>
                            <div className="text-sm text-slate-600">{data.author}</div>

                            <div className="mt-2 flex items-center gap-2 text-sm">
                                <div className="flex items-center gap-0.5">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <svg
                                            key={i}
                                            viewBox="0 0 20 20"
                                            className="h-4 w-4"
                                            fill={i < Math.round(data.rating) ? "#f59e0b" : "none"}
                                            stroke="#f59e0b"
                                        >
                                            <path d="m10 1.7 2.4 5 5.6.8-4 3.9.9 5.6-4.9-2.6-4.9 2.6.9-5.6-4-3.9 5.6-.8L10 1.7Z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-slate-500">{data.rating}</span>
                                {data.free && (
                                    <span className="ml-2 rounded-md bg-emerald-50 text-emerald-700 px-2 py-0.5 text-xs font-medium"></span>
                                )}
                            </div>

                            <p className="mt-2 text-slate-600 text-sm md:text-[15px] leading-snug line-clamp-2">
                                Sadə izahlar və ilhamverici hekayələrlə zəngin seçmə paket.
                            </p>
                        </div>


                        <button
                            onClick={rotate}
                            title="Daxili kitabları dövr et"
                            className="relative h-10 w-10 rounded-full shrink-0
                         bg-white/95 backdrop-blur ring-1 ring-indigo-100
                         hover:ring-violet-300 shadow-[0_8px_18px_rgba(2,6,23,.12)]
                         grid place-items-center transition-all duration-500
                         hover:-translate-y-0.5 hover:scale-110 active:scale-95"
                        >
                            <span
                                className="absolute inset-0 rounded-full
                               bg-gradient-to-br from-indigo-50/0 via-violet-50/0 to-fuchsia-50/0
                               hover:from-indigo-50/60 hover:to-fuchsia-50/40 transition-colors duration-500"
                            />
                            <svg viewBox="0 0 24 24" className="h-5 w-5 relative z-10" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}


function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
            <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Yeniliklər</h1>
                <p className="mt-3 md:mt-4 text-base md:text-lg text-white/90">Seçilmiş 9 kitab paketləri — hər klikdə yenilənir</p>
            </div>
            <div className="h-6 bg-gradient-to-b from-transparent to-slate-50" />
        </section>
    );
}


export default function NewItems() {
    const navigate = useNavigate();
    const [catalog, setCatalog] = useState([]);


    useEffect(() => {
        fetch("/books.json", { cache: "no-store" })
            .then((r) => (r.ok ? r.json() : []))
            .then((data) => (Array.isArray(data) ? setCatalog(data) : setCatalog([])))
            .catch(() => setCatalog([]));
    }, []);


    const openByTitle = () => {
        const TARGET_ID = 1;
        navigate(`/pdf/${TARGET_ID}`);
    };

    return (
        <div className="min-h-screen bg-reading-animated transition-all duration-1000">
            <Topbar />
            <Hero />

            <main className="max-w-6xl mx-auto px-4">
                <Section title="Bu günün yeniləri" tone="indigo">
                    <div className="space-y-6">
                        {PACKS.map((p) => (
                            <PackCard key={p.id} data={p} onOpen={openByTitle} />
                        ))}
                    </div>
                </Section>
            </main>

            <Footer />
        </div>
    );
}
