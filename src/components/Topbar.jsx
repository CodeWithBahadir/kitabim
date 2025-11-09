import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logoUrl from "../assets/newb.png";

function HomeIcon(p) { return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...p}><path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-5.5H9.5V21H5a1 1 0 0 1-1-1v-9.5Z" /></svg>) }
function OpenBookIcon(p) { return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...p}><path strokeWidth="1.8" strokeLinecap="round" d="M3 6.5A3.5 3.5 0 0 1 6.5 3H12v15H6.5A3.5 3.5 0 0 0 3 21.5V6.5Z" /><path strokeWidth="1.8" strokeLinecap="round" d="M21 6.5A3.5 3.5 0 0 0 17.5 3H12v15h5.5A3.5 3.5 0 0 1 21 21.5V6.5Z" /></svg>) }
function HeadphonesIcon(p) { return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...p}><path strokeWidth="1.8" strokeLinecap="round" d="M4 13v3a3 3 0 0 0 3 3h1v-7H7a3 3 0 0 0-3 3Zm16 0v3a3 3 0 0 1-3 3h-1v-7h1a3 3 0 0 1 3 3Z" /><path strokeWidth="1.8" strokeLinecap="round" d="M12 4a8 8 0 0 0-8 8v1h2v-1a6 6 0 1 1 12 0v1h2v-1a8 8 0 0 0-8-8Z" /></svg>) }
function SparklesIcon(p) { return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...p}><path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 4 4 1.8-4 1.8L12 15l-1.8-4L6 8.8l4-1.8L12 3Z" /><path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M18 12l.9 2 2 .9-2 .9L18 18l-.9-2-2-.9 2-.9.9-2Z" /></svg>) }
function FlameIcon(p) { return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...p}><path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 3s4 3.6 4 7.7S13.6 19 12 19s-4-3-4-8.3S12 3 12 3Z" /><path strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M6.5 13.5a5.5 5.5 0 1 0 11 0" /></svg>) }
function MicIcon(p) { return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...p}><rect x="9" y="3" width="6" height="10" rx="3" strokeWidth="1.8" /><path strokeWidth="1.8" strokeLinecap="round" d="M5 11a7 7 0 1 0 14 0M12 21v-3" /></svg>) }

const MENU = [
    { title: "Ana Səhifə", path: "/", Icon: HomeIcon },
    { title: "Kitablar", path: "/kitablar", Icon: OpenBookIcon },
    { title: "Audio kitablar", path: "/audio", Icon: HeadphonesIcon },
    { title: "Yeniliklər", path: "/new", Icon: SparklesIcon },
    { title: "Ən yaxşı kitablar", path: "/best", Icon: FlameIcon },
    { title: "Ən yaxşı audiokitablar", path: "/best-audio", Icon: MicIcon },
];

export default function Topbar() {
    const [open, setOpen] = useState(false);

    const base =
        "nav-premium group inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl text-sm font-medium whitespace-nowrap transition-all duration-[1300ms] ease-[cubic-bezier(.22,1,.36,1)] ring-1";
    const active =
        "bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white ring-violet-400 shadow-[inset_0_1px_0_rgba(255,255,255,.6),0_12px_28px_rgba(147,51,234,.4)] -translate-y-[3px] scale-[1.05]";
    const inactive =
        "bg-gradient-to-r from-indigo-50 via-violet-50 to-fuchsia-50 text-indigo-700 ring-indigo-200 hover:from-indigo-600 hover:via-violet-600 hover:to-fuchsia-600 hover:text-white hover:ring-violet-400 hover:shadow-[inset_0_1px_0_rgba(255,255,255,.6),0_12px_28px_rgba(147,51,234,.4)] hover:-translate-y-[3px] hover:scale-[1.05]";

    return (
        <header className="sticky top-0 z-30 bg-white/40 backdrop-blur-md border-b border-white/50">
            <div className="max-w-6xl mx-auto px-2 md:px-4 py-2.5">
                <div className="flex items-center gap-4">
                    {/* Logo */}
                    <div className="flex items-center gap-2 shrink-0">
                        <img
                            src={logoUrl}
                            alt="Kitabım Logo"
                            className="h-16 w-auto md:h-20 drop-shadow-lg logo-float shrink-0 select-none"
                        />
                        <div className="text-2xl md:text-3xl font-semibold tracking-tight bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-700 bg-clip-text text-transparent">
                            Bookaz
                        </div>
                    </div>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-3 ml-4">
                        {MENU.map(({ title, path, Icon }, i) => (
                            <NavLink
                                key={i}
                                to={path}
                                end={path === "/"}
                                className={({ isActive }) => `${base} ${isActive ? active : inactive}`}
                                aria-label={title}
                            >
                                <span className={`inline-flex items-center justify-center rounded-full p-1.5 transition-colors duration-[1300ms] bg-white/25 group-hover:bg-white/35`}>
                                    <Icon className="h-5 w-5 transition-colors duration-[1300ms]" />
                                </span>
                                <span className="relative z-10 pr-0.5">{title}</span>
                            </NavLink>
                        ))}
                    </nav>

                    {/* spacer */}
                    <div className="flex-1" />

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden inline-flex items-center justify-center rounded-xl px-3 py-2 ring-1 ring-indigo-200 bg-white/70 text-indigo-800"
                        aria-label="Menyunu aç"
                        onClick={() => setOpen((v) => !v)}
                    >
                        {/* sadə hamburger icon */}
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>

                {/* Mobile dropdown */}
                <div className={`md:hidden transition-all duration-300 ${open ? "mt-3 max-h-[600px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"}`}>
                    <div className="grid grid-cols-1 gap-2">
                        {MENU.map(({ title, path, Icon }, i) => (
                            <NavLink
                                key={i}
                                to={path}
                                end={path === "/"}
                                onClick={() => setOpen(false)}
                                className={({ isActive }) => `${base} ${isActive ? active : inactive} justify-start`}
                                aria-label={title}
                            >
                                <span className="inline-flex items-center justify-center rounded-full p-1.5 bg-white/25">
                                    <Icon className="h-5 w-5" />
                                </span>
                                <span className="pr-0.5">{title}</span>
                            </NavLink>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
}
