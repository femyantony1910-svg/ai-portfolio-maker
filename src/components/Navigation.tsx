/**
 * Navigation Header Component
 */

'use client';

import Link from 'next/link';
import { Button } from '@/components/ui';

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 glass-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/"
              className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            >
              PortYou
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#features"
              className="text-foreground/70 hover:text-foreground transition-colors"
            >
              Features
            </Link>
            <Link
              href="#testimonials"
              className="text-foreground/70 hover:text-foreground transition-colors"
            >
              Testimonials
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              asChild
            >
              <Link href="/ai-generator">AI Generator</Link>
            </Button>
            <Button
              size="sm"
              asChild
            >
              <Link href="/builder">Start Building</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
