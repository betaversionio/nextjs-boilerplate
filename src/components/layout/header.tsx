'use client';

import { Brand } from '@/components/shared/brand';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Button } from '@/components/ui/button';
import { mainNav } from '@/config/navigation';
import { AuthRoutes, HashRoutes } from '@/routes';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-neutral-200 bg-white/80 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/80'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Brand />

        {/* Nav links aligned after brand */}
        <div className="hidden flex-1 items-center justify-start gap-1 md:flex md:pl-6">
          {mainNav.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 md:flex-none">
          {/* Mobile menu button */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200/70 bg-white/80 text-neutral-700 shadow-sm backdrop-blur transition-colors hover:bg-white md:hidden dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-300 dark:hover:bg-neutral-900"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <ThemeToggle />

          <Link
            href={AuthRoutes.LOGIN}
            className="hidden px-3 text-sm text-neutral-600 transition-colors hover:text-neutral-900 sm:block dark:text-neutral-300 dark:hover:text-white"
          >
            Sign in
          </Link>
          <Button
            size="sm"
            className="h-9 rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white shadow-lg transition-all hover:-translate-y-[1px] dark:bg-white dark:text-neutral-900"
            asChild
          >
            <Link href={HashRoutes.CTA}>Get Started</Link>
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-neutral-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur md:hidden dark:border-neutral-800 dark:bg-neutral-950/95">
          <div className="flex flex-col gap-2">
            {mainNav.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="ghost" className="w-full" asChild>
                <Link href={AuthRoutes.LOGIN}>Sign in</Link>
              </Button>
              <Button
                className="w-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                asChild
              >
                <Link href={AuthRoutes.REGISTER}>Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </motion.header>
  );
}
