import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

export default function PdfViewer() {
    const { id } = useParams();
    const [book, setBook] = useState(null);

    useEffect(() => {
        fetch("/books.json", { cache: "no-store" })
            .then((r) => r.json())
            .then((data) => {
                const found = Array.isArray(data) ? data.find((x) => String(x.id) === String(id)) : null;
                setBook(found || null);
            })
            .catch(() => setBook(null));
    }, [id]);

    if (book === null) {
        return (
            <div className="min-h-screen bg-reading-animated">
                <Topbar />
                <div className="max-w-4xl mx-auto px-4 py-16">
                    <div className="rounded-xl bg-white p-6 shadow">
                        <div className="text-slate-700">PDF tapılmadı və ya kitab mövcud deyil.</div>
                        <Link to="/kitablar" className="mt-4 inline-block text-indigo-600 hover:underline">
                            ← Kitablara qayıt
                        </Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-reading-animated">
            <Topbar />
            <section className="relative bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <h1 className="text-2xl md:text-3xl font-bold">{book.title}</h1>
                    <p className="text-white/90">{book.author}</p>
                </div>
                <div className="h-6 bg-gradient-to-b from-transparent to-slate-50" />
            </section>

            <main className="max-w-6xl mx-auto px-4 py-6">
                <div className="rounded-xl overflow-hidden ring-1 ring-black/10 bg-white">

                    <iframe
                        title={book.title}
                        src={`${book.pdfUrl}#view=FitH`}
                        className="w-full"
                        style={{ height: "80vh", border: "0" }}
                    />
                </div>
                <div className="mt-4">
                    <Link to="/Kitablar" className="text-indigo-600 hover:underline">← Kitablara qayıt</Link>
                </div>
            </main>

            <Footer />
        </div>
    );
}
