import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Bot, Lock, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenAi: () => void;
}

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Industries', path: '/industries' },
  { label: 'Knowledge Centre', path: '/knowledge' },
  { label: 'Blogs', path: '/blogs' },
];

export default function Navbar({ onOpenAi }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-[#E7EBF0] bg-[#FFFFFF]/95 backdrop-blur-xl shadow-xs">
      <div className="mx-auto flex w-full items-center justify-between px-4 py-3.5 sm:px-8 lg:px-12">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172B45] text-[#FFFFFF] font-extrabold text-lg shadow-sm border border-[#B69A72]/40">
            MA
          </div>
          <div>
            <p className="font-display text-sm font-bold tracking-tight text-[#263445] sm:text-base">
              M A Mishra &amp; Company
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#7B3038]">
              Chartered Accountants
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#E7EBF0] text-[#172B45] font-semibold'
                    : 'text-[#64748B] hover:bg-[#F4F5F7] hover:text-[#172B45]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            onClick={onOpenAi}
            className="inline-flex items-center gap-2 rounded-lg border border-[#B69A72]/50 bg-[#F4F5F7] px-3.5 py-2 text-xs font-semibold text-[#172B45] transition hover:bg-[#E7EBF0] cursor-pointer"
          >
            <Bot className="h-4 w-4 text-[#7B3038]" />
            AI Assistant
          </button>
          <Link
            to="/portal"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7EBF0] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#263445] transition hover:bg-[#F4F5F7]"
          >
            <Lock className="h-3.5 w-3.5 text-[#B69A72]" />
            Client Portal
          </Link>
          <Link
            to="/enquiry"
            className="inline-flex items-center gap-1 rounded-lg bg-[#172B45] px-4 py-2 text-xs font-bold text-[#FFFFFF] transition hover:bg-[#263445]"
          >
            Start Enquiry
            <ArrowUpRight className="h-3.5 w-3.5 text-[#B69A72]" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-[#263445] hover:bg-[#F4F5F7] lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E7EBF0] bg-[#FFFFFF] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#263445] hover:bg-[#F4F5F7]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-[#E7EBF0] pt-3">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAi();
                }}
                className="flex items-center justify-center gap-2 rounded-lg border border-[#B69A72]/50 bg-[#F4F5F7] px-4 py-2.5 text-sm font-semibold text-[#172B45]"
              >
                <Bot className="h-4 w-4 text-[#7B3038]" />
                AI Assistant
              </button>
              <Link
                to="/portal"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#172B45] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF]"
              >
                <Lock className="h-4 w-4 text-[#B69A72]" />
                Client Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
