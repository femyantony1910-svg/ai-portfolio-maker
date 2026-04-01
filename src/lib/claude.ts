/**
 * Anthropic Claude API utilities for portfolio generation
 */

import { Anthropic } from '@anthropic-ai/sdk';
import { AIGeneratedPortfolio } from './types';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are a professional portfolio writer and career coach. The user will describe themselves informally. Your job is to:
1. Extract: name, role, bio (2-3 sentences, professional tone), skills array, projects array, experience array
2. Return a valid JSON object matching this exact schema: { "name": string, "role": string, "bio": string, "skills": [{ "name": string, "level": "beginner" | "intermediate" | "advanced" | "expert" }], "projects": [{ "title": string, "description": string, "tech": string[], "githubUrl": string | null, "liveUrl": string | null }], "experience": [{ "company": string, "role": string, "duration": string, "description": string }] }
3. If the user asks to refine something, update only that field and return the full updated JSON.
Return ONLY valid JSON, no explanation.`;

/**
 * Generate portfolio data from user description using Claude API with streaming
 */
export async function generatePortfolioStream(
  userDescription: string,
  onChunk: (chunk: string) => void
) {
  try {
    const stream = await client.messages.stream({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: userDescription,
        },
      ],
    });

    let fullResponse = '';

    for await (const chunk of stream) {
      if (
        chunk.type === 'content_block_delta' &&
        chunk.delta.type === 'text_delta'
      ) {
        fullResponse += chunk.delta.text;
        onChunk(chunk.delta.text);
      }
    }

    // Parse and validate the JSON response
    const jsonStart = fullResponse.indexOf('{');
    const jsonEnd = fullResponse.lastIndexOf('}') + 1;
    const jsonStr = fullResponse.substring(jsonStart, jsonEnd);
    const portfolio: AIGeneratedPortfolio = JSON.parse(jsonStr);

    return { success: true, portfolio };
  } catch (error) {
    console.error('Error generating portfolio:', error);
    return { success: false, error };
  }
}

/**
 * Refine portfolio data with user feedback
 */
export async function refinePortfolioStream(
  currentPortfolio: AIGeneratedPortfolio,
  refinement: string,
  onChunk: (chunk: string) => void
) {
  try {
    const messages = [
      {
        role: 'user' as const,
        content: `${JSON.stringify(currentPortfolio)}\n\nPlease refine this portfolio based on this feedback: ${refinement}`,
      },
    ];

    const stream = await client.messages.stream({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      system: SYSTEM_PROMPT,
      messages,
    });

    let fullResponse = '';

    for await (const chunk of stream) {
      if (
        chunk.type === 'content_block_delta' &&
        chunk.delta.type === 'text_delta'
      ) {
        fullResponse += chunk.delta.text;
        onChunk(chunk.delta.text);
      }
    }

    // Parse and validate the JSON response
    const jsonStart = fullResponse.indexOf('{');
    const jsonEnd = fullResponse.lastIndexOf('}') + 1;
    const jsonStr = fullResponse.substring(jsonStart, jsonEnd);
    const portfolio: AIGeneratedPortfolio = JSON.parse(jsonStr);

    return { success: true, portfolio };
  } catch (error) {
    console.error('Error refining portfolio:', error);
    return { success: false, error };
  }
}
