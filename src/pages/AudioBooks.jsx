import React, { useEffect, useState } from "react";
import Topbar from "../components/Topbar";


const BOOKS_FALLBACK = [
    { id: 1, title: "Sakit güc (audio)", author: "Susan Cain", rating: 4.5, free: true, tone: "from-indigo-300 to-indigo-700" },
    { id: 2, title: "Uğur və ya vaxtında olmaq", author: "Aleksey Qonçarov", rating: 4.6, free: true, tone: "from-sky-300 to-sky-600" },
    { id: 3, title: "Bilinçaltı hər şeyi edə bilər!", author: "John Kehoe", rating: 4.4, free: true, tone: "from-emerald-300 to-emerald-600" },
];


const Star = ({ filled }) => (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill={filled ? "#f59e0b" : "none"} stroke="#f59e0b">
        <path d="m10 1.7 2.4 5 5.6.8-4 3.9.9 5.6-4.9-2.6-4.9 2.6.9-5.6-4-3.9 5.6-.8L10 1.7Z" />
    </svg>
);


const HeadphoneMini = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor">
        <path strokeWidth="1.8" strokeLinecap="round" d="M4 13v3a3 3 0 0 0 3 3h1v-7H7a3 3 0 0 0-3 3Zm16 0v3a3 3 0 0 1-3 3h-1v-7h1a3 3 0 0 1 3 3Z" />
        <path strokeWidth="1.8" strokeLinecap="round" d="M12 4a8 8 0 0 0-8 8v1h2v-1a6 6 0 1 1 12 0v1h2v-1a8 8 0 0 0-8-8Z" />
    </svg>
);


export default function AudioBooks() {
    const [books, setBooks] = useState(BOOKS_FALLBACK);


    useEffect(() => {
        fetch("/audio-books.json", { cache: "no-store" })
            .then((res) => (res.ok ? res.json() : []))
            .then((data) => Array.isArray(data) ? setBooks(data) : setBooks([]))
            .catch(() => { });
    }, []);

    return (
        <div className="min-h-screen bg-reading-animated transition-all duration-1000">
            <Topbar />


            <section className="relative bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Audio kitablar</h1>
                    <p className="text-white/90 mt-1">Kitab sayı: {books.length}</p>
                </div>
                <div className="h-6 bg-gradient-to-b from-transparent to-slate-50" />
            </section>


            <section className="section-animated sec-indigo my-8 rounded-2xl ring-1 ring-black/5">
                <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="space-y-4 lg:col-span-10 lg:col-start-2">
                        {books.map((b) => (
                            <article
                                key={b.id}
                                className="rounded-2xl bg-white border border-black/5 shadow-sm hover:shadow-md transition p-4 md:p-5"
                            >
                                <div className="flex gap-4">

                                    <div className={`h-28 w-24 md:h-32 md:w-28 rounded-lg bg-gradient-to-br ${b.tone} relative overflow-hidden`}>
                                        <div className="absolute inset-0 ring-1 ring-black/10 rounded-lg" />
                                        <div className="absolute top-2 right-2 z-10">
                                            <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-white/85 ring-1 ring-black/10 shadow-sm">
                                                <HeadphoneMini />
                                            </span>
                                        </div>
                                    </div>


                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-[17px] md:text-lg font-semibold leading-snug">{b.title}</h3>
                                        <div className="text-sm text-slate-600">{b.author}</div>

                                        <div className="mt-2 flex items-center gap-2 text-sm">
                                            <div className="flex items-center gap-0.5">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <Star key={i} filled={i < Math.round(b.rating)} />
                                                ))}
                                            </div>
                                            <span className="text-slate-500">{b.rating}</span>
                                            {b.free && (
                                                <span className="ml-2 rounded-md bg-emerald-50 text-emerald-700 px-2 py-0.5 text-xs font-medium">

                                                </span>
                                            )}
                                        </div>


                                        <div className="mt-3">
                                            {b.audioUrl && (
                                                <audio
                                                    controls
                                                    src={b.audioUrl}
                                                    className="w-full mt-1 rounded-md"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
