/**
 * Landing Page - Hero section, features, testimonials
 */

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Button, Card } from '@/components/ui';
import { ArrowRight, Sparkles, Zap, Users } from 'lucide-react';

/**
 * Hero Section Component
 */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-block"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary">
              <Sparkles className="w-4 h-4" />
              AI-Powered Portfolio Creation
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            Create Your{' '}
            <span className="bg-gradient-to-r from-primary via-accent to-primary-light bg-clip-text text-transparent">
              Perfect Portfolio
            </span>
            <br />
            in Minutes
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto"
          >
            Let AI generate a stunning portfolio from a simple description, or
            build it manually with our beautiful form wizard. Choose from 4
            stunning themes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" asChild>
              <Link href="/ai-generator" className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Try AI Generator
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/builder" className="flex items-center gap-2">
                Build Manually
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Live Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16"
        >
          <Card
            variant="glass"
            className="overflow-hidden border-primary/20 hover:border-primary/40 transition-colors"
          >
            <div className="bg-gradient-to-b from-primary/10 to-accent/10 aspect-video rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">👨‍💻</div>
                <p className="text-foreground/70">
                  Live portfolio preview goes here
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Features Section
 */
function FeaturesSection() {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'AI-Powered',
      description:
        'Describe yourself and let Claude generate your entire portfolio instantly',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast',
      description:
        'Build a complete portfolio in minutes, not hours. Export and share instantly.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: '4 Beautiful Themes',
      description:
        'Choose from Minimal, Creative, Dark, and Glassmorphism themes.',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Powerful Features for Modern Developers
          </h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Everything you need to create and showcase your professional
            portfolio
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card
                variant="glass"
                hover
                className="text-center cursor-pointer group"
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Testimonials Section
 */
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Frontend Developer',
      text: "PortYou helped me land my dream job. The AI generated my portfolio in 5 minutes and it looks professional!",
      avatar: '👩‍💻',
    },
    {
      name: 'Alex Rodriguez',
      role: 'Full Stack Developer',
      text: 'I love how easy it is to customize. The 4 themes are gorgeous and my portfolio stands out from the rest.',
      avatar: '👨‍💼',
    },
    {
      name: 'Jordan Park',
      role: 'Product Designer',
      text: 'The live preview feature made it so easy to see changes in real-time. Highly recommend PortYou!',
      avatar: '👨‍🎨',
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">What Users Are Saying</h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Join hundreds of developers who've created stunning portfolios with
            PortYou
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card variant="glass">
                <div className="mb-4 text-4xl">{testimonial.avatar}</div>
                <p className="text-foreground/80 mb-6">{testimonial.text}</p>
                <div className="border-t border-muted pt-4">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * CTA Section
 */
function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Card
          variant="gradient"
          className="text-center max-w-2xl mx-auto border-primary/30"
        >
          <h2 className="text-3xl font-bold mb-4">
            Ready to Build Your Portfolio?
          </h2>
          <p className="text-foreground/70 mb-8">
            Start with AI or build manually. Either way, you'll have a stunning
            portfolio in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/ai-generator">Get Started with AI</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/builder">Manual Builder</Link>
            </Button>
          </div>
        </Card>
      </motion.div>
    </section>
  );
}

/**
 * Footer
 */
function Footer() {
  return (
    <footer className="border-t border-muted/50 py-8 px-4 sm:px-6 lg:px-8 text-center text-foreground/70">
      <p>
        © 2024 PortYou. Built with Next.js, Tailwind CSS, and AI by{' '}
        <span className="text-primary">your name</span>.
      </p>
    </footer>
  );
}

/**
 * Landing Page Component
 */
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
