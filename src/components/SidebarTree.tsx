import { useState } from 'react';
import { Category } from '../data/categories';
import { ChevronRight, Folder, FolderOpen } from 'lucide-react';

interface SidebarTreeProps {
  categories: Category[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  level?: number;
}

function TreeNode({
  category,
  selectedId,
  onSelect,
  level = 0,
}: {
  category: Category;
  selectedId: string | null;
  onSelect: (id: string) => void;
  level: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = category.children && category.children.length > 0;
  const isSelected = selectedId === category.id;

  return (
    <div>
      <button
        onClick={() => {
          if (hasChildren) setExpanded(!expanded);
          onSelect(category.id);
        }}
        className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-all duration-200 text-left
          ${isSelected
            ? 'bg-slate-100 text-slate-900 font-medium'
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
          }`}
        style={{ paddingLeft: `${level * 16 + 12}px` }}
      >
        {hasChildren ? (
          <ChevronRight
            size={14}
            className={`transition-transform duration-200 text-slate-400 ${expanded ? 'rotate-90' : ''}`}
          />
        ) : (
          <span className="w-3.5" />
        )}
        {expanded ? (
          <FolderOpen size={16} className="text-slate-500 shrink-0" />
        ) : (
          <Folder size={16} className="text-slate-400 shrink-0" />
        )}
        <span className="truncate">{category.name}</span>
      </button>
      {hasChildren && expanded && (
        <div className="animate-in fade-in slide-in-from-top-1 duration-200">
          {category.children!.map((child) => (
            <TreeNode
              key={child.id}
              category={child}
              selectedId={selectedId}
              onSelect={onSelect}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SidebarTree({ categories, selectedId, onSelect }: SidebarTreeProps) {
  return (
    <nav className="py-2 space-y-0.5">
      {categories.map((category) => (
        <TreeNode
          key={category.id}
          category={category}
          selectedId={selectedId}
          onSelect={onSelect}
          level={0}
        />
      ))}
    </nav>
  );
}
