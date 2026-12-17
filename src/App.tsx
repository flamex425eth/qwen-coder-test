import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import NotesPage from './pages/NotesPage';
import FilesPage from './pages/FilesPage';
import LinksPage from './pages/LinksPage';
import BooksPage from './pages/BooksPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-slate-900 antialiased">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/files" element={<FilesPage />} />
          <Route path="/links" element={<LinksPage />} />
          <Route path="/books" element={<BooksPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
