import Link from 'next/link';
import { ArrowLeft, Sparkles, ChevronRight } from 'lucide-react';
import { getToolBySlug, tools } from '@/app/lib/tool-loader';
import { Card } from '@/app/components/Card';
import { ErrorBoundary } from '@/app/components/ErrorBoundary';
import { Button } from '@/app/components/Button';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

// SEO Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: 'Tool Not Found — QuickTools',
      description: 'The requested tool could not be found.',
    };
  }

  return {
    title: `${tool.metadata.name} — QuickTools`,
    description: tool.metadata.description,
    openGraph: {
      title: `${tool.metadata.name} — QuickTools`,
      description: tool.metadata.description,
    },
  };
}

// Static Params for SSG (optional but good for performance)
export async function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.metadata.slug,
  }));
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-sm animate-scale-in">
          <div className="w-16 h-16 rounded-2xl bg-[var(--background-surface)] border border-[var(--glass-border)] flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-7 h-7 text-[var(--text-muted)]" />
          </div>
          <h1 className="text-xl font-bold text-[var(--text-primary)] mb-2">
            Tool Not Found
          </h1>
          <p className="text-[var(--text-tertiary)] text-sm mb-6">
            The tool you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link href="/">
            <Button variant="primary" size="lg" className="w-full">
              ← Back Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Determine if component is loaded dynamically or statically (it's dynamic now)
  const ToolComponent = tool.component;

  const relatedTools = tools
    .filter((t) => t.metadata.category === tool.metadata.category && t.metadata.slug !== slug)
    .slice(0, 4);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ambient orbs */}
      <div
        className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full mix-blend-screen filter blur-[80px] opacity-[0.05] animate-float pointer-events-none"
        style={{ background: 'radial-gradient(circle, #818cf8 0%, transparent 70%)' }}
      />

      {/* ——— Header ——— */}
      <header className="sticky top-0 z-40 glass-effect-strong" role="banner">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto py-4 sm:py-5">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-3">
              <ol className="flex items-center gap-1.5 text-sm">
                <li>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text-secondary)] font-medium transition-colors"
                  >
                    <ArrowLeft size={14} />
                    Tools
                  </Link>
                </li>
                <li className="text-[var(--text-muted)]">
                  <ChevronRight size={12} />
                </li>
                <li>
                  <span className="text-[var(--text-tertiary)] font-medium">
                    {tool.metadata.category}
                  </span>
                </li>
              </ol>
            </nav>

            {/* Title */}
            <div className="flex items-start gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-1 tracking-tight">
                  {tool.metadata.name}
                </h1>
                <p className="text-[var(--text-tertiary)] text-sm">
                  {tool.metadata.description}
                </p>
              </div>
              <span
                className="category-badge flex-shrink-0 mt-1"
                data-category={tool.metadata.category}
              >
                {tool.metadata.category}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ——— Tool Content ——— */}
      <main className="w-full relative z-10" role="main">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          <div className="max-w-4xl mx-auto animate-scale-in">
            <ErrorBoundary>
              <ToolComponent />
            </ErrorBoundary>
          </div>
        </div>

        {/* ——— Related Tools ——— */}
        {relatedTools.length > 0 && (
          <section className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-[var(--glass-border)]">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-[var(--text-primary)] mb-1">
                  More {tool.metadata.category} Tools
                </h2>
                <p className="text-[var(--text-muted)] text-sm">
                  Discover other utilities in this category
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedTools.map((relatedTool, idx) => (
                  <Link key={relatedTool.metadata.slug} href={`/tool/${relatedTool.metadata.slug}`}>
                    <Card
                      interactive
                      className="h-full p-5 group animate-scale-in"
                      style={{ animationDelay: `${idx * 50}ms` }}
                    >
                      <h3 className="text-[0.9375rem] font-semibold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent-indigo)] transition-colors">
                        {relatedTool.metadata.name}
                      </h3>
                      <p className="text-[var(--text-tertiary)] text-sm leading-relaxed line-clamp-2">
                        {relatedTool.metadata.description}
                      </p>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
