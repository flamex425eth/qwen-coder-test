import { useState, useMemo } from 'react';
import SidebarTree from '../components/SidebarTree';
import SearchBar from '../components/SearchBar';
import TagList from '../components/TagList';
import { booksCategories } from '../data/categories';
import { books } from '../data/books';
import { Star, BookOpen } from 'lucide-react';

export default function BooksPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesCategory = !selectedCategory || book.categoryId === selectedCategory ||
        booksCategories.some(cat =>
          cat.id === selectedCategory && cat.children?.some(child => child.id === book.categoryId)
        );
      const matchesSearch = !searchQuery ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesTag = !activeTag || book.tags.includes(activeTag);
      const matchesStatus = !statusFilter || book.status === statusFilter;
      return matchesCategory && matchesSearch && matchesTag && matchesStatus;
    });
  }, [selectedCategory, searchQuery, activeTag, statusFilter]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    filteredBooks.forEach(book => book.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, [filteredBooks]);

  const statusLabels = {
    reading: 'Читаю',
    completed: 'Прочитано',
    planned: 'В планах',
  };

  const statusColors = {
    reading: 'bg-blue-50 text-blue-700 border-blue-200',
    completed: 'bg-green-50 text-green-700 border-green-200',
    planned: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6 min-h-[calc(100vh-56px)]">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-slate-200 pr-4">
        <h2 className="text-sm font-semibold text-slate-800 mb-3 px-3">Каталоги</h2>
        <SidebarTree
          categories={booksCategories}
          selectedId={selectedCategory}
          onSelect={(id) => setSelectedCategory(id === selectedCategory ? null : id)}
        />

        {/* Status Filter */}
        <div className="mt-6 px-3">
          <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Статус</h3>
          <div className="space-y-1">
            {Object.entries(statusLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setStatusFilter(statusFilter === key ? null : key)}
                className={`w-full text-left px-2 py-1.5 text-sm rounded-md transition-all duration-200
                  ${statusFilter === key ? 'bg-slate-100 font-medium text-slate-800' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 min-w-0">
        <div className="mb-6 space-y-3">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Поиск по книгам..."
          />
          {allTags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-slate-400">Теги:</span>
              <TagList tags={allTags} onTagClick={(tag) => setActiveTag(tag === activeTag ? null : tag)} activeTag={activeTag} />
            </div>
          )}
        </div>

        <div className="space-y-3">
          {filteredBooks.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <p>Книги не найдены</p>
            </div>
          ) : (
            filteredBooks.map((book) => (
              <div
                key={book.id}
                className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <BookOpen size={16} className="text-slate-400 shrink-0" />
                      <h3 className="font-medium text-slate-800 truncate">{book.title}</h3>
                    </div>
                    <p className="text-sm text-slate-500 mb-2">{book.author}</p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <TagList tags={book.tags} />
                      <span className={`px-2 py-0.5 text-xs rounded-full border ${statusColors[book.status]}`}>
                        {statusLabels[book.status]}
                      </span>
                    </div>
                  </div>
                  {book.rating && (
                    <div className="flex items-center gap-0.5 shrink-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={i < book.rating! ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
