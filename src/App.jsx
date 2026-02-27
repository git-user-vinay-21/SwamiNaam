import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import BlogPage from "./Blog/Blog/BlogPage";

/* Optional future pages */
function Podcast() {
  return <h1 style={{ textAlign: "center" }}>Podcast Page</h1>;
}

function About() {
  return <h1 style={{ textAlign: "center" }}>About Swami Naam</h1>;
}

function Contact() {
  return <h1 style={{ textAlign: "center" }}>Contact Page</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default blog page */}
        <Route path="/" element={<BlogPage />} />

        {/* Navbar routes (future pages) */}
        <Route path="/podcast" element={<Podcast />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Redirect unknown route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
