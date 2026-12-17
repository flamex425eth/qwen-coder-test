import { useState, useMemo } from 'react';
import SidebarTree from '../components/SidebarTree';
import SearchBar from '../components/SearchBar';
import TagList from '../components/TagList';
import { linksCategories } from '../data/categories';
import { links } from '../data/links';
import { ExternalLink, Calendar } from 'lucide-react';

export default function LinksPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredLinks = useMemo(() => {
    return links.filter((link) => {
      const matchesCategory = !selectedCategory || link.categoryId === selectedCategory ||
        linksCategories.some(cat =>
          cat.id === selectedCategory && cat.children?.some(child => child.id === link.categoryId)
        );
      const matchesSearch = !searchQuery ||
        link.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        link.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        link.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesTag = !activeTag || link.tags.includes(activeTag);
      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [selectedCategory, searchQuery, activeTag]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    filteredLinks.forEach(link => link.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, [filteredLinks]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6 min-h-[calc(100vh-56px)]">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-slate-200 pr-4">
        <h2 className="text-sm font-semibold text-slate-800 mb-3 px-3">Каталоги</h2>
        <SidebarTree
          categories={linksCategories}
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
            placeholder="Поиск по ссылкам..."
          />
          {allTags.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-slate-400">Теги:</span>
              <TagList tags={allTags} onTagClick={(tag) => setActiveTag(tag === activeTag ? null : tag)} activeTag={activeTag} />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredLinks.length === 0 ? (
            <div className="col-span-2 text-center py-12 text-slate-400">
              <p>Ссылки не найдены</p>
            </div>
          ) : (
            filteredLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all duration-200 block"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-medium text-slate-800 group-hover:text-blue-600 transition-colors">
                    {link.title}
                  </h3>
                  <ExternalLink size={14} className="text-slate-400 group-hover:text-blue-500 transition-colors shrink-0 mt-0.5" />
                </div>
                <p className="text-sm text-slate-500 mb-3 line-clamp-2">{link.description}</p>
                <div className="flex items-center justify-between">
                  <TagList tags={link.tags} />
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Calendar size={12} />
                    {link.addedAt}
                  </span>
                </div>
              </a>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
