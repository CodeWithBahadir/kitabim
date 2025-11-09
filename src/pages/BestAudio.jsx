import React, { useState } from "react";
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


const COMMON_AUDIO_URL = "/audios/fatiha.mp3";


const TOP_AUDIO = [
    { id: 1, title: "Uğur yolları (audio)", author: "A. Qonçarov", rating: 4.9, votes: 2812, tone: TONES[0] },
    { id: 2, title: "Cinayət və Cəza (audio)", author: "F. Dostoyevski", rating: 4.8, votes: 3401, tone: TONES[5] },
    { id: 3, title: "Sakit Güc (audio)", author: "Susan Cain", rating: 4.7, votes: 1987, tone: TONES[4] },
    { id: 4, title: "Bilinçaltı hər şeyi… (audio)", author: "John Kehoe", rating: 4.7, votes: 2330, tone: TONES[2] },
    { id: 5, title: "Qoca və Dəniz (audio)", author: "E. Heminquey", rating: 4.6, votes: 1750, tone: TONES[3] },
    { id: 6, title: "Qara qanadlar (audio)", author: "K. R. Safon", rating: 4.6, votes: 1621, tone: TONES[5] },
    { id: 7, title: "Alışqan Beyin (audio)", author: "C. Duhigg", rating: 4.6, votes: 1490, tone: TONES[8] },
    { id: 8, title: "Dənizin Oğulları (audio)", author: "—", rating: 4.5, votes: 1187, tone: TONES[1] },
    { id: 9, title: "Kiçik Qəhrəman (audio)", author: "—", rating: 4.5, votes: 1109, tone: TONES[4] },
    { id: 10, title: "Gənc Şair (audio)", author: "—", rating: 4.4, votes: 980, tone: TONES[6] },
];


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
function Stars({ value = 0 }) {
    const n = Math.round(value);
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill={i < n ? "#f59e0b" : "none"} stroke="#f59e0b">
                    <path d="m10 1.7 2.4 5 5.6.8-4 3.9.9 5.6-4.9-2.6-4.9 2.6.9-5.6-4-3.9 5.6-.8L10 1.7Z" />
                </svg>
            ))}
        </div>
    );
}
function HeadphonesIcon(props) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
            <path strokeWidth="1.8" strokeLinecap="round" d="M12 4a8 8 0 0 0-8 8v2h2v-2a6 6 0 1 1 12 0v2h2v-2a8 8 0 0 0-8-8Z" />
            <path strokeWidth="1.8" strokeLinecap="round" d="M5 14v3a3 3 0 0 0 3 3h1v-7H8a3 3 0 0 0-3 3Zm14 0v3a3 3 0 0 1-3 3h-1v-7h1a3 3 0 0 1 3 3Z" />
        </svg>
    );
}


function BestAudioCard({ book, index }) {
    const [saved, setSaved] = useState(false);
    return (
        <article className="group relative rounded-2xl bg-white border border-black/5 hover:shadow-xl shadow-md transition-all overflow-hidden">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-28 w-[120%] bg-gradient-to-b from-violet-200/40 to-transparent blur-2xl pointer-events-none" />
            <div className="p-4 md:p-5 flex gap-4">

                <div className={`relative shrink-0 rounded-xl overflow-hidden bg-gradient-to-br ${book.tone}
                         h-28 w-24 md:h-32 md:w-28 book-3d book-shine book-edge`}>
                    <div className="book-paper rounded-lg" />

                    <div className="absolute -left-2 -top-2 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-lg shadow-md">
                        #{index + 1}
                    </div>

                    <div className="absolute -right-2 -top-2 h-7 w-7 rounded-full bg-white/90 ring-1 ring-black/10 grid place-items-center shadow">
                        <HeadphonesIcon className="h-4 w-4 text-indigo-700" />
                    </div>
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <h3 className="text-[17px] md:text-lg font-semibold leading-snug">{book.title}</h3>
                            <div className="text-sm text-slate-600">{book.author}</div>

                            <div className="mt-2 flex items-center gap-3 text-sm">
                                <Stars value={book.rating} />
                                <span className="text-slate-500">{book.rating.toFixed(1)}</span>
                            </div>

                            <p className="mt-2 text-slate-600 text-sm md:text-[15px] leading-snug line-clamp-2">
                                Səs keyfiyyəti və nəqletmə ilə seçilən, ən çox dinlənən audiokitab.
                            </p>


                            <div className="mt-3">
                                <audio
                                    controls
                                    src={book.audioUrl}
                                    className="w-full mt-1 rounded-md"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}


function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
            <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Ən yaxşı audiokitablar</h1>
                <p className="mt-3 md:mt-4 text-base md:text-lg text-white/90">
                    Ən çox dinlənən kitablar
                </p>
            </div>
            <div className="h-6 bg-gradient-to-b from-transparent to-slate-50" />
        </section>
    );
}


export default function BestAudio() {
    const [sort, setSort] = useState("Reytinq");


    const withAudio = TOP_AUDIO.map((b) => ({ ...b, audioUrl: COMMON_AUDIO_URL }));

    const sorted = [...withAudio].sort((a, b) => {
        if (sort === "Reytinq") return b.rating - a.rating;
        if (sort === "Dinləmə sayı") return b.votes - a.votes;
        return b.rating * b.votes - a.rating * a.votes;
    });

    return (
        <div className="min-h-screen bg-reading-animated transition-all duration-1000">
            <Topbar />
            <Hero />


            <main className="max-w-6xl mx-auto px-4">
                <Section title="Sıralama" tone="amber">

                </Section>

                <Section title="Top 10 audiokitab" tone="indigo">
                    <div className="grid gap-5 md:gap-6">
                        {sorted.map((b, i) => (
                            <BestAudioCard key={b.id} book={b} index={i} />
                        ))}
                    </div>
                </Section>
            </main>

            <Footer />
        </div>
    );
}
