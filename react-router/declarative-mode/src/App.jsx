import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import AboutPage from "./pages/AboutPage";
import Footer from "./components/Footer";
import BlogPage from "./pages/blogs/BlogPage";
import BlogDetailPage from "./pages/blogs/BlogDetailPage";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blogs" element={<BlogPage />} />
        <Route path="/blogs/:id" element={<BlogDetailPage />} />
      </Routes>
      <div>
        <Link to="/">
          <button>Go to Home</button>
        </Link>

        <Link to="/contact">
          <button>Go to Contact</button>
        </Link>

        <Link to="/about">
          <button>Go to About</button>
        </Link>

        <Link to="/blogs">
          <button>Go to Blog</button>
        </Link>
      </div>
      <Footer />
    </>
  );
}
export default App;
