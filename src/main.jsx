import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";
import App from "./App";            // Ana səhifə (Hero + bölmələr)
import Books from "./pages/Books";  // Kitablar səhifəsi
import AudioBooks from "./pages/AudioBooks";
import NewItems from "./pages/NewItems";
import BestBooks from "./pages/BestBooks";
import BestAudio from "./pages/BestAudio";
import "./index.css";
import Pdf from "./pages/pdf";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/kitablar" element={<Books />} />
        <Route path="/audio" element={<AudioBooks />} />
        <Route path="/new" element={<NewItems />} />
        <Route path="/best" element={<BestBooks />} />
        <Route path="/best-audio" element={<BestAudio />} />
        <Route path="/pdf/:id" element={<Pdf />} />
      </Routes>
    </HashRouter>
  </React.StrictMode>
);




