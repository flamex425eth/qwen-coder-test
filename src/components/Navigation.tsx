import { Link, useLocation } from 'react-router-dom';
import { Home, FileText, FolderOpen, LinkIcon, BookOpen, ArrowLeft } from 'lucide-react';

export default function Navigation() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {!isHome && (
            <Link
              to="/"
              className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Назад</span>
            </Link>
          )}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center group-hover:bg-slate-700 transition-colors">
              <span className="text-white text-sm font-bold">N</span>
            </div>
            <span className="font-semibold text-slate-800 hidden sm:block">NoteVault</span>
          </Link>
        </div>
        <nav className="flex items-center gap-1">
          <NavLink to="/notes" icon={<FileText size={16} />} label="Заметки" active={location.pathname.startsWith('/notes')} />
          <NavLink to="/files" icon={<FolderOpen size={16} />} label="Файлы" active={location.pathname.startsWith('/files')} />
          <NavLink to="/links" icon={<LinkIcon size={16} />} label="Ссылки" active={location.pathname.startsWith('/links')} />
          <NavLink to="/books" icon={<BookOpen size={16} />} label="Книги" active={location.pathname.startsWith('/books')} />
        </nav>
      </div>
    </header>
  );
}

function NavLink({ to, icon, label, active }: { to: string; icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg transition-all duration-200
        ${active
          ? 'bg-slate-100 text-slate-900 font-medium'
          : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
        }`}
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
    </Link>
  );
}
