import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blog';
import { NotebookPen } from 'lucide-react';

const TagChip = ({
  tag,
  color,
}: {
  tag: string;
  color: 'brand' | 'green' | 'yellow' | 'red' | 'purple';
}) => {
  const colorMap: Record<string, string> = {
    brand: 'text-brand-400',
    green: 'text-chip-green-text',
    yellow: 'text-chip-yellow-text',
    red: 'text-chip-red-text',
    purple: 'text-chip-purple-text',
  };

  return (
    <span className={`code-tag-chip border border-surface-border ${colorMap[color]}`}>
      {tag}
    </span>
  );
};

export default function BlogList() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="border-b border-surface-border bg-surface-ground">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <NotebookPen size={20} color="#b3d109d1" />
          <h1 className="font-mono font-bold text-lg text-main">BLOG & NOTES</h1>
          <span className="text-xs text-content-muted font-mono ml-auto">
            {blogPosts.length} posts
          </span>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
        <div className="space-y-4">
          {blogPosts.map((blog) => (
            <Link
              key={blog.id}
              to={`/blog/${blog.slug}`}
              className="block border border-surface-border p-5 hover:border-l-brand-400 hover:border-l-[3px] transition-all bg-surface-panel/10 group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-1 flex-wrap">
                  {blog.tags.map((tag, index) => (
                    <TagChip key={`${tag.tag}-${index}`} tag={tag.tag} color={tag.color} />
                  ))}
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <span className="text-xs text-content-muted font-mono">
                    {blog.date}
                  </span>
                  <span className="code-tag-chip text-content-muted font-mono">
                    {blog.readingTime}min read
                  </span>
                </div>
              </div>
              <h2 className="font-bold text-base text-content-base mb-2 group-hover:text-brand-400 transition-colors">
                {blog.title}
              </h2>
              <p className="text-sm text-content-muted line-clamp-2 leading-relaxed">
                {blog.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
