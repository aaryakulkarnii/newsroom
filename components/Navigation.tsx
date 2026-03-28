"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Zap, Video, GitBranch, Globe2, Menu, X, Bell, Search } from "lucide-react";

const navItems = [
  { href: "/my-et",        label: "My ET",          icon: TrendingUp, color: "text-gold"   },
  { href: "/navigator",    label: "News Navigator",  icon: Zap,        color: "text-scarlet" },
  { href: "/video-studio", label: "Video Studio",    icon: Video,      color: "text-azure"  },
  { href: "/story-arc",    label: "Story Arc",       icon: GitBranch,  color: "text-jade"   },
  { href: "/vernacular",   label: "Vernacular",      icon: Globe2,     color: "text-gold-light" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname        = usePathname();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-gold rounded flex items-center justify-center">
                <span className="font-display font-black text-ink-950 text-sm leading-none">ET</span>
              </div>
              <span className="font-display font-bold text-pearl text-sm hidden sm:block">
                Newsroom <span className="text-gold text-xs font-normal">AI</span>
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-0.5">
              {navItems.map(({ href, label, icon: Icon, color }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all nav-link
                      ${active ? "text-gold bg-gold/10" : "text-pearl/60 hover:text-pearl"}`}
                  >
                    <Icon size={12} className={active ? "text-gold" : color} />
                    {label}
                  </Link>
                );
              })}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1.5">
              <button aria-label="Search" className="w-8 h-8 flex items-center justify-center text-pearl/40 hover:text-pearl/80 transition-colors rounded-lg hover:bg-white/5">
                <Search size={14} />
              </button>
              <button aria-label="Notifications" className="w-8 h-8 flex items-center justify-center text-pearl/40 hover:text-pearl/80 transition-colors relative rounded-lg hover:bg-white/5">
                <Bell size={14} />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-scarlet rounded-full" />
              </button>
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-ink-950 text-xs font-bold select-none">
                A
              </div>
              <button
                aria-label="Toggle menu"
                className="md:hidden text-pearl/60 w-8 h-8 flex items-center justify-center"
                onClick={() => setOpen(!open)}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-14 left-0 right-0 z-40 glass border-b border-white/5 md:hidden"
          >
            {navItems.map(({ href, label, icon: Icon, color }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-6 py-3.5 text-sm border-b border-white/5 transition-colors
                  ${pathname === href ? "text-gold bg-gold/5" : "text-pearl/60 hover:text-pearl/90"}`}
              >
                <Icon size={14} className={color} />
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
