import { Link } from 'react-router-dom';
import { FileText, FolderOpen, LinkIcon, BookOpen, Cpu } from 'lucide-react';
import Motherboard3D from '../components/Motherboard3D';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">NoteVault</h1>
        <p className="text-lg text-slate-500 max-w-xl mx-auto">
          Ваше персональное пространство для заметок, файлов, ссылок и книг. Всё в одном месте.
        </p>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <QuickLink to="/notes" icon={<FileText size={24} />} title="Мои заметки" description="Организуйте мысли" color="bg-blue-50 text-blue-600" />
        <QuickLink to="/files" icon={<FolderOpen size={24} />} title="Файлы" description="Документы и медиа" color="bg-emerald-50 text-emerald-600" />
        <QuickLink to="/links" icon={<LinkIcon size={24} />} title="Ссылки" description="Закладки и ресурсы" color="bg-purple-50 text-purple-600" />
        <QuickLink to="/books" icon={<BookOpen size={24} />} title="Книги" description="Библиотека" color="bg-amber-50 text-amber-600" />
      </div>

      {/* 3D Motherboard Section */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Cpu size={20} className="text-slate-600" />
          <h2 className="text-xl font-semibold text-slate-800">3D Модель оборудования</h2>
        </div>
        <p className="text-sm text-slate-500 mb-4">
          Наведите на компонент материнской платы, чтобы увидеть его название. Кликните для перехода к заметкам.
        </p>
        <Motherboard3D />
      </div>
    </div>
  );
}

function QuickLink({ to, icon, title, description, color }: { to: string; icon: React.ReactNode; title: string; description: string; color: string }) {
  return (
    <Link
      to={to}
      className="group p-5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all duration-200"
    >
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${color} transition-transform duration-200 group-hover:scale-110`}>
        {icon}
      </div>
      <h3 className="font-medium text-slate-800 mb-1">{title}</h3>
      <p className="text-sm text-slate-500">{description}</p>
    </Link>
  );
}
