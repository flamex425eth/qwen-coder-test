import { useState, useMemo } from 'react';
import SidebarTree from '../components/SidebarTree';
import SearchBar from '../components/SearchBar';
import TagList from '../components/TagList';
import { filesCategories } from '../data/categories';
import { files } from '../data/files';
import { FileIcon, Calendar, HardDrive } from 'lucide-react';

export default function FilesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredFiles = useMemo(() => {
    return files.filter((file) => {
      const matchesCategory = !selectedCategory || file.categoryId === selectedCategory ||
        filesCategories.some(cat =>
          cat.id === selectedCategory && cat.children?.some(child => child.id === file.categoryId)
        );
      const matchesSearch = !searchQuery ||
        file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        file.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesTag = !activeTag || file.tags.includes(activeTag);
      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [selectedCategory, searchQuery, activeTag]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    filteredFiles.forEach(file => file.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, [filteredFiles]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6 min-h-[calc(100vh-56px)]">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-slate-200 pr-4">
        <h2 className="text-sm font-semibold text-slate-800 mb-3 px-3">Каталоги</h2>
        <SidebarTree
          categories={filesCategories}
          selectedId={selectedCategory}
          onSelect={(id) => setSelectedCategory(id === selectedCategory ? null : id)}
        />
      </aside>

      {/* Content */}
      <main className="flex-1 min-w-0">
        <div className="mb-6 space-y-3">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Поиск по файлам..."
          />
          {allTags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-slate-400">Теги:</span>
              <TagList tags={allTags} onTagClick={(tag) => setActiveTag(tag === activeTag ? null : tag)} activeTag={activeTag} />
            </div>
          )}
        </div>

        <div className="space-y-2">
          {filteredFiles.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <p>Файлы не найдены</p>
            </div>
          ) : (
            filteredFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                  <FileIcon size={18} className="text-slate-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-slate-800 truncate">{file.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <TagList tags={file.tags} />
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-400 shrink-0">
                  <span className="flex items-center gap-1">
                    <HardDrive size={12} />
                    {file.size}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {file.uploadedAt}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                    {file.type}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
