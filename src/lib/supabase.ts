/**
 * Supabase client initialization and utility functions
 */

import { createClient } from '@supabase/supabase-js';
import { PortfolioData } from './types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const hasValidCredentials =
  supabaseUrl &&
  supabaseKey &&
  supabaseUrl.startsWith('http') &&
  supabaseUrl !== 'your_supabase_url_here';

if (!hasValidCredentials) {
  console.warn('Supabase credentials not configured or invalid');
}

// Create client only if credentials are valid
export const supabase = hasValidCredentials
  ? createClient(supabaseUrl!, supabaseKey!)
  : null;

/**
 * Save a portfolio to Supabase
 */
export async function savePortfolio(portfolio: PortfolioData) {
  try {
    if (!supabase) {
      return {
        success: false,
        error: new Error('Supabase not configured'),
      };
    }

    const { data, error } = await supabase
      .from('portfolios')
      .upsert(
        {
          slug: portfolio.slug,
          name: portfolio.name,
          data: portfolio,
          theme: portfolio.theme,
          views: portfolio.views || 0,
        },
        { onConflict: 'slug' }
      )
      .select();

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error saving portfolio:', error);
    return { success: false, error };
  }
}

/**
 * Get a portfolio by slug
 */
export async function getPortfolioBySlug(slug: string) {
  try {
    if (!supabase) {
      return {
        success: false,
        error: new Error('Supabase not configured'),
      };
    }

    const { data, error } = await supabase
      .from('portfolios')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) throw error;
    
    // Increment view count
    if (data) {
      await supabase
        .from('portfolios')
        .update({ views: (data.views || 0) + 1 })
        .eq('slug', slug);
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    return { success: false, error };
  }
}

/**
 * Get all portfolios
 */
export async function getAllPortfolios() {
  try {
    if (!supabase) {
      return {
        success: false,
        error: new Error('Supabase not configured'),
      };
    }

    const { data, error } = await supabase
      .from('portfolios')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { success: true, data };
  } catch (error) {
    console.error('Error fetching portfolios:', error);
    return { success: false, error };
  }
}

/**
 * Delete a portfolio by slug
 */
export async function deletePortfolio(slug: string) {
  try {
    if (!supabase) {
      return {
        success: false,
        error: new Error('Supabase not configured'),
      };
    }

    const { error } = await supabase
      .from('portfolios')
      .delete()
      .eq('slug', slug);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.error('Error deleting portfolio:', error);
    return { success: false, error };
  }
}

/**
 * Duplicate a portfolio
 */
export async function duplicatePortfolio(slug: string, newSlug: string) {
  try {
    if (!supabase) {
      return {
        success: false,
        error: new Error('Supabase not configured'),
      };
    }

    const { data, error: fetchError } = await supabase
      .from('portfolios')
      .select('*')
      .eq('slug', slug)
      .single();

    if (fetchError) throw fetchError;

    const newData = {
      ...data,
      slug: newSlug,
      created_at: new Date().toISOString(),
      views: 0,
    };

    const { data: newPortfolio, error: insertError } = await supabase
      .from('portfolios')
      .insert([newData])
      .select();

    if (insertError) throw insertError;
    return { success: true, data: newPortfolio };
  } catch (error) {
    console.error('Error duplicating portfolio:', error);
    return { success: false, error };
  }
}
