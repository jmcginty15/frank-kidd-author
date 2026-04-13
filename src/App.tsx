import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToHash from "./components/ScrollToHash";
import HomePage from "./pages/HomePage";
import BookPage from "./pages/BookPage";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book/:slug" element={<BookPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
