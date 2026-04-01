/**
 * AI Portfolio Generator Page
 * Chat-style interface for generating portfolios with Claude AI
 */

'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Button, Card, Input, Textarea } from '@/components/ui';
import { AIGeneratedPortfolio } from '@/lib/types';
import { Send, Sparkles, Loader } from 'lucide-react';

/**
 * Message component for chat display
 */
interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
}

export default function AIGeneratorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content:
        "Hi! 👋 I'm your AI portfolio assistant. Tell me about yourself, your skills, projects, and experience. I'll generate a professional portfolio for you in minutes.",
    },
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streaming, setStreaming] = useState('');
  const [portfolio, setPortfolio] = useState<AIGeneratedPortfolio | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streaming]);

  /**
   * Handle form submission
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Start streaming
    setIsLoading(true);
    setStreaming('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: input }),
      });

      if (!response.ok) throw new Error('Failed to generate portfolio');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      if (!reader) throw new Error('No response body');

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines[lines.length - 1];

        for (let i = 0; i < lines.length - 1; i++) {
          const line = lines[i];
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.substring(6));

              if (data.type === 'chunk') {
                setStreaming((prev) => prev + data.data);
              } else if (data.type === 'complete') {
                setPortfolio(data.data);
                setMessages((prev) => [
                  ...prev,
                  {
                    id: Date.now().toString(),
                    type: 'ai',
                    content: `Great! I've generated your portfolio. You can now review, edit, and customize it before saving.`,
                  },
                ]);
                setStreaming('');
              } else if (data.type === 'error') {
                setMessages((prev) => [
                  ...prev,
                  {
                    id: Date.now().toString(),
                    type: 'ai',
                    content: `Sorry, I encountered an error: ${data.data}`,
                  },
                ]);
                setStreaming('');
              }
            } catch (e) {
              // Ignore JSON parse errors
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: 'ai',
          content: 'Sorry, something went wrong. Please try again.',
        },
      ]);
      setStreaming('');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Use generated portfolio
   */
  const handleUsePortfolio = () => {
    if (portfolio) {
      // Store in sessionStorage for builder to pick up
      sessionStorage.setItem('generatedPortfolio', JSON.stringify(portfolio));
      window.location.href = '/builder';
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
            <Sparkles className="w-10 h-10 text-primary" />
            AI Portfolio Generator
          </h1>
          <p className="text-foreground/70 text-lg">
            Describe yourself, and I'll create your professional portfolio in
            seconds
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <Card variant="glass" className="h-96 overflow-hidden flex flex-col">
              {/* Messages  */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${
                      message.type === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-xs px-4 py-3 rounded-lg ${
                        message.type === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </motion.div>
                ))}

                {streaming && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex justify-start"
                  >
                    <div className="max-w-xs px-4 py-3 rounded-lg bg-muted/70">
                      <p className="text-sm text-foreground/80 whitespace-pre-wrap">
                        {streaming}
                      </p>
                    </div>
                  </motion.div>
                )}

                {isLoading && !streaming && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-muted">
                      <Loader className="w-4 h-4 animate-spin text-primary" />
                      <p className="text-sm text-foreground/70">
                        Generating your portfolio...
                      </p>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <form onSubmit={handleSubmit} className="border-t border-muted p-4">
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Tell me about yourself, your skills, projects, and experience..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={isLoading}
                    className="resize-none h-12"
                  />
                  <Button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    size="md"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>

          {/* Generated Portfolio Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <Card variant="glass" className="sticky top-20">
              <h2 className="text-xl font-bold mb-4">Generated Portfolio</h2>

              {portfolio ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-foreground/60">Name</p>
                    <p className="font-semibold">{portfolio.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Role</p>
                    <p className="font-semibold">{portfolio.role}</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Bio</p>
                    <p className="text-sm">{portfolio.bio}</p>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60 mb-2">
                      Skills ({portfolio.skills.length})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {portfolio.skills.slice(0, 5).map((skill, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs rounded bg-primary/20 text-primary"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">
                      Projects: {portfolio.projects.length}
                    </p>
                    <p className="text-sm text-foreground/60">
                      Experience: {portfolio.experience.length}
                    </p>
                  </div>

                  <Button
                    onClick={handleUsePortfolio}
                    className="w-full"
                    size="md"
                  >
                    Use This Portfolio
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-foreground/50 text-sm">
                    Generated portfolio will appear here
                  </p>
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
