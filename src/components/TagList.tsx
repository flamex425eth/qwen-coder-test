interface TagListProps {
  tags: string[];
  onTagClick?: (tag: string) => void;
  activeTag?: string | null;
}

export default function TagList({ tags, onTagClick, activeTag }: TagListProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onTagClick?.(tag)}
          className={`px-2 py-0.5 text-xs rounded-full border transition-all duration-200
            ${activeTag === tag
              ? 'bg-slate-800 text-white border-slate-800'
              : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-700'
            }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
