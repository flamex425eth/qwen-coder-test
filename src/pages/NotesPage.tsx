import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SidebarTree from '../components/SidebarTree';
import SearchBar from '../components/SearchBar';
import TagList from '../components/TagList';
import { notesCategories } from '../data/categories';
import { notes } from '../data/notes';
import { Calendar, Tag } from 'lucide-react';

export default function NotesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(searchParams.get('category'));
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  const isChildOfCategory = (categoryId: string, parentId: string): boolean => {
    const parent = notesCategories.find(cat => cat.id === parentId);
    if (!parent) return false;
    if (parent.id === categoryId) return true;
    return parent.children?.some(child => child.id === categoryId) || false;
  };

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesCategory = !selectedCategory || 
        note.categoryId === selectedCategory || 
        isChildOfCategory(note.categoryId, selectedCategory);
      const matchesSearch = !searchQuery || 
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesTag = !activeTag || note.tags.includes(activeTag);
      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [selectedCategory, searchQuery, activeTag]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    filteredNotes.forEach(note => note.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, [filteredNotes]);

  const handleCategorySelect = (id: string) => {
    setSelectedCategory(id === selectedCategory ? null : id);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6 min-h-[calc(100vh-56px)]">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-slate-200 pr-4">
        <h2 className="text-sm font-semibold text-slate-800 mb-3 px-3">Каталоги</h2>
        <SidebarTree
          categories={notesCategories}
          selectedId={selectedCategory}
          onSelect={handleCategorySelect}
        />
      </aside>

      {/* Content */}
      <main className="flex-1 min-w-0">
        <div className="mb-6 space-y-3">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Поиск по заметкам..."
          />
          {allTags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <Tag size={14} className="text-slate-400" />
              <TagList tags={allTags} onTagClick={(tag) => setActiveTag(tag === activeTag ? null : tag)} activeTag={activeTag} />
            </div>
          )}
        </div>

        <div className="space-y-3">
          {filteredNotes.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <p>Заметки не найдены</p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <article
                key={note.id}
                className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all duration-200"
              >
                <h3 className="font-medium text-slate-800 mb-1">{note.title}</h3>
                <p className="text-sm text-slate-500 mb-3 line-clamp-2">{note.content}</p>
                <div className="flex items-center justify-between">
                  <TagList tags={note.tags} />
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Calendar size={12} />
                    <span>{note.updatedAt}</span>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
