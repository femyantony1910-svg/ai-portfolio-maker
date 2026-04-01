/**
 * 404 Not Found Page for Portfolio Viewer
 */

import Link from 'next/link';
import { Button } from '@/components/ui';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-2xl text-foreground/70 mb-8">Portfolio not found</p>
      <p className="text-foreground/60 mb-8 max-w-md text-center">
        The portfolio you're looking for doesn't exist or may have been deleted.
      </p>
      <Button asChild>
        <Link href="/">← Back to Home</Link>
      </Button>
    </div>
  );
}
