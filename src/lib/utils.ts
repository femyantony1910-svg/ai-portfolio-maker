/**
 * Utility functions for the portfolio maker
 */

import { PortfolioData } from './types';

/**
 * Generate a URL-safe slug from a string
 */
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Check if a slug is unique (would need async check with database in real scenario)
 */
export async function isSlugUnique(slug: string): Promise<boolean> {
  // This would check against database in production
  return true;
}

/**
 * Format date range for display
 */
export function formatDateRange(startDate?: string, endDate?: string): string {
  if (!startDate) return '';
  
  const start = new Date(startDate).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  if (!endDate) return `${start} - Present`;

  const end = new Date(endDate).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });

  return `${start} - ${end}`;
}

/**
 * Create a default portfolio object
 */
export function createEmptyPortfolio(name = 'New Portfolio'): PortfolioData {
  return {
    name,
    role: '',
    bio: '',
    photoUrl: '',
    socials: [],
    skills: [],
    projects: [],
    experience: [],
    education: [],
    theme: 'minimal',
  };
}

/**
 * Validate portfolio data
 */
export function validatePortfolio(portfolio: PortfolioData): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!portfolio.name?.trim()) {
    errors.push('Name is required');
  }

  if (!portfolio.role?.trim()) {
    errors.push('Role is required');
  }

  if (!portfolio.bio?.trim()) {
    errors.push('Bio is required');
  }

  if (portfolio.skills.length === 0) {
    errors.push('At least one skill is required');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Export portfolio as JSON
 */
export function exportAsJSON(portfolio: PortfolioData): string {
  return JSON.stringify(portfolio, null, 2);
}

/**
 * Generate a shareable URL
 */
export function generateShareableUrl(slug: string, baseUrl?: string): string {
  const url = baseUrl || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  return `${url}/portfolio/${slug}`;
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}
