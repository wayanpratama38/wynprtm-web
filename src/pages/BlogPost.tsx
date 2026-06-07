import { useParams, Link, Navigate } from 'react-router-dom';
import { blogPosts } from '../data/blog';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

// Vite raw imports — loads markdown files as strings
const markdownFiles = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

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

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((b) => b.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const content =
    markdownFiles[`../content/blog/${post.contentFile}`] as string;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Back navigation */}
      <div className="border-b border-surface-border bg-surface-ground">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-content-muted hover:text-brand-400 transition-colors font-mono"
          >
            <ArrowLeft size={14} />
            <span>Back to Blog</span>
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
        {/* Meta */}
        <header className="mb-8">
          <div className="flex gap-1 flex-wrap mb-4">
            {post.tags.map((tag, index) => (
              <TagChip key={`${tag.tag}-${index}`} tag={tag.tag} color={tag.color} />
            ))}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-main mb-4 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-content-muted font-mono">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {post.readingTime} min read
            </span>
          </div>
          <div className="h-px bg-surface-border w-full mt-6" />
        </header>

        {/* Content */}
        <div className="blog-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            components={{
              h2: ({ children }) => (
                <h2 className="text-xl font-bold text-main mt-10 mb-4">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-lg font-bold text-main mt-8 mb-3">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="text-sm text-content-base leading-relaxed mb-4">
                  {children}
                </p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-inside text-sm text-content-base leading-relaxed mb-4 space-y-1 pl-2">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside text-sm text-content-base leading-relaxed mb-4 space-y-1 pl-2">
                  {children}
                </ol>
              ),
              li: ({ children }) => (
                <li className="text-sm text-content-base">{children}</li>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-2 border-brand-400 pl-4 my-4 text-content-muted italic text-sm">
                  {children}
                </blockquote>
              ),
              code: ({ className, children }) => {
                const match = /language-(\w+)/.exec(className || '');
                const isInline = !match;
                if (isInline) {
                  return (
                    <code className="bg-surface-panel px-1.5 py-0.5 rounded text-xs font-mono text-brand-400 border border-surface-border">
                      {children}
                    </code>
                  );
                }
                return (
                  <code className={className}>{children}</code>
                );
              },
              pre: ({ children }) => (
                <pre className="bg-surface-panel border border-surface-border rounded p-4 overflow-x-auto my-4 text-sm font-mono">
                  {children}
                </pre>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-400 hover:underline"
                >
                  {children}
                </a>
              ),
              hr: () => <hr className="border-surface-border my-8" />,
              table: ({ children }) => (
                <div className="overflow-x-auto my-4">
                  <table className="w-full border-collapse border border-surface-border text-sm">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="border border-surface-border px-3 py-2 text-left bg-surface-panel font-mono text-xs text-content-muted">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border border-surface-border px-3 py-2 text-content-base">
                  {children}
                </td>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
}
