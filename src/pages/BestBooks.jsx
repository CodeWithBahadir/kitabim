import React, { useState } from "react";
import { Link } from "react-router-dom";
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


const TOP_BOOKS = [
    { id: 1, title: "Uğur və vaxtında olmaq", author: "Aleksey Qonçarov", rating: 4.9, votes: 2812, tone: TONES[0] },
    { id: 2, title: "Cinayət və Cəza", author: "Fyodor Dostoyevski", rating: 4.8, votes: 3401, tone: TONES[5] },
    { id: 3, title: "Sakit Güc", author: "Susan Cain", rating: 4.7, votes: 1987, tone: TONES[4] },
    { id: 4, title: "Bilinçaltı hər şeyi edə bilər!", author: "John Kehoe", rating: 4.7, votes: 2330, tone: TONES[2] },
    { id: 5, title: "Qoca və Dəniz", author: "Ernest Heminquey", rating: 4.6, votes: 1750, tone: TONES[3] },
    { id: 6, title: "Qara qanadlar", author: "Karlos R. Safon", rating: 4.6, votes: 1621, tone: TONES[5] },
    { id: 7, title: "Alışqan Beyin", author: "Charles Duhigg", rating: 4.6, votes: 1490, tone: TONES[8] },
    { id: 8, title: "Dənizin Oğulları", author: "—", rating: 4.5, votes: 1187, tone: TONES[1] },
    { id: 9, title: "Kiçik Qəhrəman", author: "—", rating: 4.5, votes: 1109, tone: TONES[4] },
    { id: 10, title: "Gənc Şair", author: "—", rating: 4.4, votes: 980, tone: TONES[6] },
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
                <svg key={i} viewBox="0 0 20 20" className="h-4 w-4"
                    fill={i < n ? "#f59e0b" : "none"} stroke="#f59e0b">
                    <path d="m10 1.7 2.4 5 5.6.8-4 3.9.9 5.6-4.9-2.6-4.9 2.6.9-5.6-4-3.9 5.6-.8L10 1.7Z" />
                </svg>
            ))}
        </div>
    );
}


function BestCard({ book, index, targetId }) {
    return (
        <article className="group relative rounded-2xl bg-white border border-black/5 hover:shadow-xl shadow-md transition-all overflow-hidden">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-28 w-[120%] bg-gradient-to-b from-violet-200/40 to-transparent blur-2xl pointer-events-none" />
            <div className="p-4 md:p-5 flex gap-4">

                <Link to={`/pdf/${targetId}`} aria-label={`${book.title} PDF aç`} className="shrink-0">
                    <div className={`relative shrink-0 rounded-xl overflow-hidden bg-gradient-to-br ${book.tone}
              h-28 w-24 md:h-32 md:w-28 book-3d book-shine book-edge`}>
                        <div className="book-paper rounded-lg" />
                        <div className="absolute -left-2 -top-2 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow-md">
                            #{index + 1}
                        </div>
                    </div>
                </Link>


                <div className="flex-1 min-w-0">
                    <h3 className="text-[17px] md:text-lg font-semibold leading-snug">{book.title}</h3>
                    <div className="text-sm text-slate-600">{book.author}</div>
                    <div className="mt-2 flex items-center gap-3 text-sm">
                        <Stars value={book.rating} />
                        <span className="text-slate-500">{book.rating.toFixed(1)}</span>
                    </div>
                    <p className="mt-2 text-slate-600 text-sm md:text-[15px] leading-snug line-clamp-2">
                        Oxucuların ən çox bəyəndiyi və reytinqdə yüksək yer tutan seçmə kitab.
                    </p>
                </div>
            </div>
        </article>
    );
}


function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
            <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                    Ən yaxşı kitablar
                </h1>
                <p className="mt-3 md:mt-4 text-base md:text-lg text-white/90">
                    Reytinqinə görə ən çox sevilən kitablar
                </p>
            </div>
            <div className="h-6 bg-gradient-to-b from-transparent to-slate-50" />
        </section>
    );
}


function SortTabs() {
    return (
        <div className="flex flex-wrap gap-2">

        </div>
    );
}


export default function BestBooks() {
    const TARGET_ID = 1;
    const sorted = [...TOP_BOOKS].sort((a, b) => b.rating - a.rating);

    return (
        <div className="min-h-screen bg-reading-animated transition-all duration-1000">
            <Topbar />
            <Hero />

            <main className="max-w-6xl mx-auto px-4">
                <Section title="Sıralama" tone="amber">
                    <SortTabs />
                </Section>

                <Section title="Top 10" tone="indigo">
                    <div className="grid gap-5 md:gap-6">
                        {sorted.map((b, i) => (
                            <BestCard key={b.id} book={b} index={i} targetId={TARGET_ID} />
                        ))}
                    </div>
                </Section>
            </main>

            <Footer />
        </div>
    );
}
