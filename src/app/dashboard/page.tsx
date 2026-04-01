/**
 * Dashboard Page
 * User's portfolio management hub
 */

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Button, Card } from '@/components/ui';
import { Loader, Eye, Edit2, Trash2, Copy } from 'lucide-react';

interface PortfolioItem {
  id: string;
  slug: string;
  name: string;
  role: string;
  theme: string;
  views: number;
  created_at: string;
}

export default function DashboardPage() {
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  
  /**
   * Fetch portfolios
   */
  useEffect(() => {
    const fetchPortfolios = async () => {
      try {
        const response = await fetch('/api/portfolio');
        if (response.ok) {
          const data = await response.json();
          setPortfolios(data || []);
        }
      } catch (error) {
        console.error('Error fetching portfolios:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolios();
  }, []);

  /**
   * Delete portfolio
   */
  const handleDelete = async (slug: string) => {
    if (!confirm('Are you sure you want to delete this portfolio?')) return;

    setDeleting(slug);
    try {
      const response = await fetch(`/api/portfolio?slug=${slug}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setPortfolios(portfolios.filter((p) => p.slug !== slug));
        alert('Portfolio deleted successfully');
      }
    } catch (error) {
      console.error('Error deleting portfolio:', error);
      alert('Failed to delete portfolio');
    } finally {
      setDeleting(null);
    }
  };

  /**
   * Duplicate portfolio
   */
  const handleDuplicate = async (portfolio: PortfolioItem) => {
    const newSlug = `${portfolio.slug}-copy-${Date.now()}`;
    try {
      const response = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...portfolio,
          slug: newSlug,
          name: `${portfolio.name} (Copy)`,
          id: undefined,
          created_at: new Date().toISOString(),
          views: 0,
        }),
      });

      if (response.ok) {
        alert('Portfolio duplicated! Redirecting to editor...');
        localStorage.setItem('portfolioDraft', JSON.stringify({
          ...portfolio,
          slug: newSlug,
          id: undefined,
        }));
        window.location.href = '/builder';
      }
    } catch (error) {
      console.error('Error duplicating portfolio:', error);
      alert('Failed to duplicate portfolio');
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Your Portfolios</h1>
              <p className="text-foreground/70">
                Manage, edit, and share your professional portfolios
              </p>
            </div>
            <Button asChild>
              <Link href="/builder">+ Create New</Link>
            </Button>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : portfolios.length === 0 ? (
          <Card variant="glass" className="text-center py-20">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-2xl font-bold mb-2">No portfolios yet</h2>
            <p className="text-foreground/70 mb-6">
              Create your first portfolio to get started
            </p>
            <div className="flex justify-center gap-4">
              <Button asChild>
                <Link href="/builder">Build Manually</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/ai-generator">Use AI Generator</Link>
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolios.map((portfolio, idx) => (
              <motion.div
                key={portfolio.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <Card
                  variant="glass"
                  hover
                  className="flex flex-col h-full group"
                >
                  <div className="flex-1 mb-4">
                    <h3 className="text-xl font-bold mb-1">{portfolio.name}</h3>
                    <p className="text-sm text-primary font-medium mb-3">
                      {portfolio.role}
                    </p>
                    <div className="flex gap-4 text-sm text-foreground/60 mb-4">
                      <span>Theme: {portfolio.theme}</span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" /> {portfolio.views} views
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      asChild
                      size="sm"
                      variant="ghost"
                      className="flex-1"
                    >
                      <Link href={`/portfolio/${portfolio.slug}`}>
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      variant="ghost"
                      className="flex-1"
                    >
                      <Link href="/builder" onClick={() => {
                        localStorage.setItem('portfolioDraft', JSON.stringify(portfolio));
                      }}>
                        <Edit2 className="w-4 h-4 mr-1" />
                        Edit
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDuplicate(portfolio)}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDelete(portfolio.slug)}
                      disabled={deleting === portfolio.slug}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
