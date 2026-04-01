/**
 * API Routes for Portfolio CRUD
 * GET /api/portfolio - Get all portfolios
 * GET /api/portfolio?slug=slug - Get portfolio by slug
 * POST /api/portfolio - Create/update portfolio
 * DELETE /api/portfolio?slug=slug - Delete portfolio
 */

import { savePortfolio, getPortfolioBySlug, getAllPortfolios, deletePortfolio } from '@/lib/supabase';
import { PortfolioData } from '@/lib/types';
import { generateSlug } from '@/lib/utils';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (slug) {
      // Get single portfolio by slug
      const result = await getPortfolioBySlug(slug);
      if (result.success) {
        return Response.json(result.data);
      } else {
        return Response.json({ error: 'Portfolio not found' }, { status: 404 });
      }
    } else {
      // Get all portfolios
      const result = await getAllPortfolios();
      if (result.success) {
        return Response.json(result.data);
      } else {
        return Response.json({ error: 'Failed to fetch portfolios' }, { status: 500 });
      }
    }
  } catch (error) {
    console.error('GET error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const portfolio: PortfolioData = await request.json();

    // Validate required fields
    if (!portfolio.name || !portfolio.role || !portfolio.bio) {
      return Response.json(
        { error: 'Name, role, and bio are required' },
        { status: 400 }
      );
    }

    // Generate slug if not provided
    if (!portfolio.slug) {
      portfolio.slug = generateSlug(portfolio.name);
    }

    // Save to Supabase
    const result = await savePortfolio(portfolio);

    if (result.success) {
      return Response.json(result.data, { status: 201 });
    } else {
      return Response.json({ error: 'Failed to save portfolio' }, { status: 500 });
    }
  } catch (error) {
    console.error('POST error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    if (!slug) {
      return Response.json({ error: 'Slug is required' }, { status: 400 });
    }

    const result = await deletePortfolio(slug);

    if (result.success) {
      return Response.json({ success: true });
    } else {
      return Response.json({ error: 'Failed to delete portfolio' }, { status: 500 });
    }
  } catch (error) {
    console.error('DELETE error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
