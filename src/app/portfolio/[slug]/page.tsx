/**
 * Portfolio Viewer Page
 * Dynamic route that displays saved portfolios: /portfolio/[slug]
 */

import { notFound } from 'next/navigation';
import {
  MinimalTheme,
  DarkTheme,
  GlassmorphismTheme,
  CreativeTheme,
} from '@/components/portfolio/Themes';
import { supabase } from '@/lib/supabase';

/**
 * Generate static params for ISR
 */
export async function generateStaticParams() {
  try {
    if (!supabase) {
      return [];
    }

    const { data: portfolios } = await supabase
      .from('portfolios')
      .select('slug')
      .limit(100);

    return (portfolios || []).map((p) => ({
      slug: p.slug,
    }));
  } catch (error) {
    return [];
  }
}

/**
 * Portfolio Viewer Component
 */
export default async function PortfolioPage({
  params,
}: {
  params: { slug: string };
}) {
  // Handle case where supabase is not configured
  if (!supabase) {
    notFound();
  }

  // Fetch portfolio from Supabase
  const { data: portfolio, error } = await supabase
    .from('portfolios')
    .select('*')
    .eq('slug', params.slug)
    .single();

  if (error || !portfolio) {
    notFound();
  }

  const portfolioData = portfolio.data;

  // Select theme renderer
  const renderTheme = () => {
    switch (portfolioData.theme) {
      case 'minimal':
        return <MinimalTheme portfolio={portfolioData} />;
      case 'creative':
        return <CreativeTheme portfolio={portfolioData} />;
      case 'dark':
        return <DarkTheme portfolio={portfolioData} />;
      case 'glassmorphism':
        return <GlassmorphismTheme portfolio={portfolioData} />;
      default:
        return <DarkTheme portfolio={portfolioData} />;
    }
  };

  return (
    <>
      {/* Print CSS for PDF download */}
      <style>{`
        @media print {
          body, html {
            margin: 0;
            padding: 0;
          }
        }
      `}</style>

      <main className="relative">
        {renderTheme()}

        {/* Download PDF Button (hidden in print) */}
        <button
          onClick={() => window.print()}
          className="fixed bottom-8 right-8 z-50 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors shadow-lg no-print"
        >
          📥 Download PDF
        </button>
      </main>
    </>
  );
}
