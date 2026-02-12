'use client';

import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
  Search, Sparkles, Zap, Command,
  Receipt, Calculator, DollarSign, TrendingUp,
  Lock, KeyRound, Fingerprint,
  Code, Settings, Clock, SearchCode, Palette,
  Ruler, Calendar, Percent, Activity,
  QrCode, Type, FileText, Link2, Lightbulb,
} from 'lucide-react';
import { Card, CardDescription, CardTitle } from '@/app/components/Card';
import { tools } from '@/app/lib/tool-loader';
import clsx from 'clsx';

const categories = ['All', 'Finance', 'Security', 'Dev Tools', 'Utilities', 'Everyday'] as const;

const categoryIcons: Record<string, React.ReactNode> = {
  All: <Zap size={14} />,
  Finance: <DollarSign size={14} />,
  Security: <Lock size={14} />,
  'Dev Tools': <Code size={14} />,
  Utilities: <Ruler size={14} />,
  Everyday: <Lightbulb size={14} />,
};

const toolIconMap: Record<string, React.ReactNode> = {
  Receipt: <Receipt size={20} />,
  Calculator: <Calculator size={20} />,
  DollarSign: <DollarSign size={20} />,
  TrendingUp: <TrendingUp size={20} />,
  Lock: <Lock size={20} />,
  Key: <KeyRound size={20} />,
  Fingerprint: <Fingerprint size={20} />,
  Code: <Code size={20} />,
  Settings: <Settings size={20} />,
  Clock: <Clock size={20} />,
  Search: <SearchCode size={20} />,
  Palette: <Palette size={20} />,
  Ruler: <Ruler size={20} />,
  Calendar: <Calendar size={20} />,
  Percent: <Percent size={20} />,
  Activity: <Activity size={20} />,
  QrCode: <QrCode size={20} />,
  Type: <Type size={20} />,
  FileText: <FileText size={20} />,
  Link: <Link2 size={20} />,
  Lightbulb: <Lightbulb size={20} />,
};

export default function Home() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[number]>('All');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut: Ctrl/Cmd + K to focus search
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      searchRef.current?.focus();
    }
    if (e.key === 'Escape' && document.activeElement === searchRef.current) {
      searchRef.current?.blur();
      setSearch('');
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const q = search.toLowerCase();
      const matchesSearch =
        tool.metadata.name.toLowerCase().includes(q) ||
        tool.metadata.description.toLowerCase().includes(q) ||
        tool.metadata.category.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === 'All' || tool.metadata.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ambient gradient orbs */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full mix-blend-screen filter blur-[80px] opacity-[0.06] animate-float pointer-events-none"
        style={{ background: 'radial-gradient(circle, #818cf8 0%, #6366f1 40%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full mix-blend-screen filter blur-[80px] opacity-[0.05] animate-float pointer-events-none"
        style={{ background: 'radial-gradient(circle, #a78bfa 0%, #7c3aed 40%, transparent 70%)', animationDelay: '2s' }}
      />

      {/* ——— Navbar ——— */}
      <header className="sticky top-0 z-40 glass-effect-strong" role="banner">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto py-3.5 sm:py-4 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2.5 group" aria-label="QuickTools Home">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/30 transition-shadow duration-300">
                <Sparkles className="w-4.5 h-4.5 text-white" />
              </div>
              <span className="text-base sm:text-lg font-bold text-[var(--text-primary)] tracking-tight">
                QuickTools
              </span>
            </Link>

            <p className="hidden md:block text-xs text-[var(--text-muted)] font-medium tracking-wide">
              Developer Utility Platform
            </p>

            <button
              onClick={() => searchRef.current?.focus()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--background-surface)] border border-[var(--glass-border)] text-[var(--text-muted)] text-xs hover:border-[var(--glass-border-hover)] hover:text-[var(--text-tertiary)] transition-all"
              aria-label="Focus search (Ctrl+K)"
            >
              <Command size={12} />
              <span className="font-medium">K</span>
            </button>
          </div>
        </div>
      </header>

      {/* ——— Main Content ——— */}
      <main className="w-full relative z-10" role="main">
        {/* Hero */}
        <section className="w-full px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-4">
          <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3 animate-slide-up">
              <span className="bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
                Your Dev Toolkit
              </span>
            </h1>
            <p className="text-[var(--text-tertiary)] text-base sm:text-lg animate-slide-up" style={{ animationDelay: '0.08s' }}>
              {tools.length} powerful, free utilities for everyday development tasks
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.15s' }}>
            <div className={clsx(
              'relative transition-all duration-300',
              searchFocused && 'scale-[1.02]'
            )}>
              {/* Search glow */}
              <div className={clsx(
                'absolute inset-0 rounded-2xl transition-all duration-500 pointer-events-none',
                searchFocused
                  ? 'bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-indigo-500/15 blur-xl opacity-100'
                  : 'opacity-0'
              )} />
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] w-4.5 h-4.5 pointer-events-none" />
                <input
                  ref={searchRef}
                  type="text"
                  role="searchbox"
                  placeholder="Search tools..."
                  aria-label="Search tools"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  className={clsx(
                    'w-full pl-11 pr-20 py-3 sm:py-3.5',
                    'border-[1.5px] border-[var(--glass-border)] rounded-xl',
                    'bg-[var(--background-surface)] backdrop-blur-xl',
                    'text-[var(--text-primary)] text-sm',
                    'placeholder:text-[var(--text-muted)]',
                    'focus:outline-none focus:border-[var(--accent-indigo)]',
                    'focus:shadow-[0_0_0_3px_rgba(99,102,241,0.1),0_4px_20px_rgba(99,102,241,0.08)]',
                    'focus:bg-[rgba(255,255,255,0.05)]',
                    'transition-all duration-200'
                  )}
                />
                <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--background-elevated)] border border-[var(--glass-border)] text-[var(--text-muted)] text-[0.6875rem] font-medium">
                  <Command size={10} />K
                </kbd>
              </div>
            </div>
          </div>

          {/* Category Pills */}
          <div className="max-w-3xl mx-auto mb-8">
            <nav
              className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide animate-slide-up"
              style={{ animationDelay: '0.2s' }}
              role="tablist"
              aria-label="Tool categories"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={clsx(
                    'flex items-center gap-1.5 px-3.5 py-2 rounded-lg whitespace-nowrap text-[0.8125rem] font-medium transition-all duration-200 flex-shrink-0',
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-white/[0.04]'
                  )}
                >
                  {categoryIcons[cat]}
                  {cat}
                </button>
              ))}
            </nav>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="w-full px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
          <div className="max-w-7xl mx-auto">
            {filteredTools.length === 0 ? (
              <div className="text-center py-20 animate-fade-in">
                <div className="w-14 h-14 rounded-2xl bg-[var(--background-surface)] border border-[var(--glass-border)] flex items-center justify-center mx-auto mb-5">
                  <Search className="w-6 h-6 text-[var(--text-muted)]" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1.5">
                  No tools found
                </h3>
                <p className="text-[var(--text-tertiary)] text-sm">
                  Try adjusting your search or category filter
                </p>
                <button
                  onClick={() => { setSearch(''); setSelectedCategory('All'); }}
                  className="mt-4 text-sm font-medium text-[var(--accent-indigo)] hover:text-[var(--accent-purple)] transition-colors"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-[var(--text-muted)] text-sm">
                    <span className="text-[var(--text-secondary)] font-semibold">{filteredTools.length}</span>{' '}
                    {filteredTools.length === 1 ? 'tool' : 'tools'}
                    {selectedCategory !== 'All' && (
                      <> in <span className="text-[var(--text-secondary)]">{selectedCategory}</span></>
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {filteredTools.map((tool, idx) => (
                    <Link key={tool.metadata.slug} href={`/tool/${tool.metadata.slug}`}>
                      <Card
                        interactive
                        className="h-full p-5 sm:p-6 group animate-scale-in"
                        style={{ animationDelay: `${idx * 40}ms` }}
                      >
                        {/* Icon */}
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/15 to-purple-500/15 border border-[var(--glass-border)] flex items-center justify-center mb-4 text-[var(--accent-indigo)] group-hover:from-indigo-500/25 group-hover:to-purple-500/25 group-hover:text-[var(--accent-purple)] transition-all duration-300">
                          {toolIconMap[tool.metadata.icon] || <Zap size={20} />}
                        </div>

                        {/* Content */}
                        <CardTitle className="mb-1 group-hover:text-[var(--accent-indigo)] transition-colors">
                          {tool.metadata.name}
                        </CardTitle>
                        <CardDescription className="line-clamp-2">
                          {tool.metadata.description}
                        </CardDescription>

                        {/* Footer */}
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--glass-border)]">
                          <span
                            className="category-badge"
                            data-category={tool.metadata.category}
                          >
                            {tool.metadata.category}
                          </span>
                          <span className="text-[var(--text-muted)] group-hover:text-[var(--accent-indigo)] transition-colors text-sm">
                            →
                          </span>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      {/* ——— Footer ——— */}
      <footer className="w-full border-t border-[var(--glass-border)] relative z-10" role="contentinfo">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[var(--text-muted)] text-xs">
              <span className="font-semibold text-[var(--text-tertiary)]">{tools.length}</span> tools • Always free • No signup
            </p>
            <p className="text-[var(--text-muted)] text-xs">
              Built with Github Copilot CLI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
