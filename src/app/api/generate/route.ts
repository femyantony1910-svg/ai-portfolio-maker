/**
 * API Route for Claude AI Portfolio Generation
 * Endpoint: POST /api/generate
 * Returns: Server-Sent Events (SSE) stream
 */

import { generatePortfolioStream } from '@/lib/claude';

export async function POST(request: Request) {
  try {
    const { description } = await request.json();

    if (!description || description.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Description is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Create a readable stream for SSE
    const stream = new ReadableStream({
      async start(controller) {
        const chunks: string[] = [];

        try {
          const result = await generatePortfolioStream(
            description,
            (chunk) => {
              chunks.push(chunk);
              // Send text event for SSE
              controller.enqueue(`data: ${JSON.stringify({ type: 'chunk', data: chunk })}\n\n`);
            }
          );

          if (result.success) {
            // Send final event with complete data
            controller.enqueue(
              `data: ${JSON.stringify({ type: 'complete', data: result.portfolio })}\n\n`
            );
          } else {
            controller.enqueue(
              `data: ${JSON.stringify({ type: 'error', data: 'Failed to generate portfolio' })}\n\n`
            );
          }
        } catch (error) {
          console.error('Stream error:', error);
          controller.enqueue(
            `data: ${JSON.stringify({ type: 'error', data: String(error) })}\n\n`
          );
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('API error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
