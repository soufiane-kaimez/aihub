import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToolsPage from './pages/ToolsPage';
import FeedPage from './pages/FeedPage';
import ArticlePage from './pages/ArticlePage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<ToolsPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/articles" element={<FeedPage />} />
          <Route path="/articles/:slug" element={<ArticlePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
