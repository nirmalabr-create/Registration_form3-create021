import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { AppView } from '../types';

interface TopBarProps {
  activeView: AppView;
  hasSubmission: boolean;
  onNavigate: (view: AppView) => void;
  onPrimaryAction: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'form', label: 'Application' },
  { id: 'summary', label: 'Summary' },
  { id: 'source', label: 'Source Files' },
  { id: 'guidelines', label: 'Guidelines' },
];

export function TopBar({
  activeView,
  hasSubmission,
  onNavigate,
  onPrimaryAction,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryLabel = activeView === 'form' ? 'Fill Sample' : 'New Application';

  const handleNavClick = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('form')}
          className="cursor-pointer font-serif text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          Meridian Registry
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative cursor-pointer py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-slate-900'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {item.id === 'summary' && hasSubmission ? (
                  <span className="ml-1.5 font-mono text-[11px] text-[#1e3a8a] tabular-nums">
                    (1+)
                  </span>
                ) : null}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#1e3a8a] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onPrimaryAction();
              setMobileMenuOpen(false);
            }}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-sm bg-[#1e3a8a] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#172554]"
          >
            {primaryLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-slate-200 text-slate-700 md:hidden hover:bg-slate-50"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-11 w-full cursor-pointer items-center justify-between border-b border-slate-100 py-2 text-left text-sm font-medium ${
                    isActive ? 'text-[#1e3a8a]' : 'text-slate-700'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'summary' && hasSubmission ? (
                    <span className="font-mono text-xs text-slate-500">Saved</span>
                  ) : null}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                onPrimaryAction();
                setMobileMenuOpen(false);
              }}
              className="mt-3 min-h-11 w-full cursor-pointer rounded-sm bg-[#1e3a8a] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#172554]"
            >
              {primaryLabel}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
