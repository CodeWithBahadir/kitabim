import React, { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";



const BOOKS_FALLBACK = [
    { id: 1, title: "Uğur və ya vaxtında olmaq", author: "Aleksey Qonçarov", rating: 4.6, free: true, tone: "from-sky-300 to-sky-600" },
    { id: 2, title: "Cinayət və Cəza", author: "Fyodor Dostoyevski", rating: 4.6, free: false, tone: "from-indigo-300 to-indigo-700" },
    { id: 3, title: "Bilinçaltı hər şeyi edə bilər!", author: "John Kehoe", rating: 4.4, free: true, tone: "from-emerald-300 to-emerald-600" },
    { id: 4, title: "Qara qanadlar", author: "Karlos Ruiz Safon", rating: 4.3, free: false, tone: "from-purple-300 to-purple-700" },
    { id: 5, title: "Sakit güc", author: "Susan Cain", rating: 4.5, free: true, tone: "from-amber-300 to-orange-600" },
    { id: 6, title: "Alışqan beyin", author: "Charles Duhigg", rating: 4.4, free: false, tone: "from-rose-300 to-rose-600" },
    { id: 7, title: "Dəniz fəslələri", author: "Ernest Heminquey", rating: 4.2, free: false, tone: "from-cyan-300 to-blue-700" },
];


const Star = ({ filled }) => (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill={filled ? "#f59e0b" : "none"} stroke="#f59e0b">
        <path d="m10 1.7 2.4 5 5.6.8-4 3.9.9 5.6-4.9-2.6-4.9 2.6.9-5.6-4-3.9 5.6-.8L10 1.7Z" />
    </svg>
);


const BookmarkIcon = () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor">
        <path d="M6 4h12a2 2 0 0 1 2 2v14l-8-4-8 4V6a2 2 0 0 1 2-2Z" strokeWidth="1.6" />
    </svg>
);


export default function Books() {
    const [books, setBooks] = useState(BOOKS_FALLBACK);

    useEffect(() => {
        fetch("/books.json", { cache: "no-store" })
            .then((res) => (res.ok ? res.json() : []))
            .then((data) => Array.isArray(data) ? setBooks(data) : setBooks([]))
            .catch(() => { });
    }, []);

    return (
        <div className="min-h-screen bg-reading-animated transition-all duration-1000">

            <Topbar />
            <section className="relative bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                <div className="max-w-6xl mx-auto px-4 py-10 md:py-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Bütün kitablar</h1>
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

                                    <Link
                                        to={`/pdf/${b.id}`}
                                        aria-label={`${b.title} PDF aç`}
                                        className="block"
                                    >
                                        <div
                                            className={`h-28 w-24 md:h-32 md:w-28 rounded-lg bg-gradient-to-br ${b.tone} relative overflow-hidden`}
                                        >
                                            <div className="absolute inset-0 ring-1 ring-black/10 rounded-lg" />
                                        </div>
                                    </Link>



                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h3 className="text-[17px] md:text-lg font-semibold leading-snug">
                                                    {b.title}
                                                </h3>
                                                <div className="text-sm text-slate-600">{b.author}</div>

                                                <div className="mt-2 flex items-center gap-2 text-sm">
                                                    <div className="flex items-center gap-0.5">
                                                        {Array.from({ length: 5 }).map((_, i) => (
                                                            <Star key={i} filled={i < Math.round(b.rating || 0)} />
                                                        ))}
                                                    </div>
                                                    <span className="text-slate-500">{b.rating}</span>
                                                    {b.free && (
                                                        <span className="ml-2 rounded-md bg-emerald-50 text-emerald-700 px-2 py-0.5 text-xs font-medium">

                                                        </span>
                                                    )}
                                                </div>




                                            </div>


                                        </div>

                                        <p className="mt-2 text-slate-600 text-sm md:text-[15px] leading-snug">
                                            Sadə izahlar və ilhamverici hekayələrlə zəngin kitab.
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}


function FilterCard({ title, items = [] }) {
    return (
        <div className="rounded-2xl bg-white border border-black/5 shadow-sm">
            <div className="px-4 py-3 border-b border-black/5 flex items-center justify-between">
                <div className="font-semibold">{title}</div>
                <svg viewBox="0 0 20 20" className="h-4 w-4 text-slate-500">
                    <path d="m6 8 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
            </div>
            <ul className="p-2">
                {items.map((it, i) => (
                    <li
                        key={i}
                        className="px-3 py-2 rounded-lg text-sm hover:bg-slate-50 cursor-pointer flex items-center justify-between"
                    >
                        <span>{it}</span>
                        {i === 0 && <span className="text-[11px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">✔</span>}
                    </li>
                ))}
            </ul>
        </div>
    );
}
