/**
 * Manual Portfolio Builder Page
 * Multi-step form wizard with live preview
 */

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { Button, Card, Input, Textarea, Badge } from '@/components/ui';
import {
  PortfolioData,
  Skill,
  Project,
  Experience,
  Theme,
  SkillLevel,
} from '@/lib/types';
import { createEmptyPortfolio, generateId, generateSlug } from '@/lib/utils';
import { ChevronRight, ChevronLeft, Save } from 'lucide-react';

type BuilderStep = 'personal' | 'skills' | 'projects' | 'experience' | 'theme';

/**
 * Portfolio Builder Component
 */
export default function BuilderPage() {
  const [step, setStep] = useState<BuilderStep>('personal');
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    // Try to load from sessionStorage (from AI generator)
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('generatedPortfolio');
      if (stored) {
        sessionStorage.removeItem('generatedPortfolio');
        return JSON.parse(stored);
      }
    }
    return createEmptyPortfolio();
  });

  const [isSaving, setIsSaving] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('portfolioDraft');
    if (stored) {
      setPortfolio(JSON.parse(stored));
    }
  }, []);

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem('portfolioDraft', JSON.stringify(portfolio));
  }, [portfolio]);

  /**
   * Step 1: Personal Info
   */
  const PersonalInfoStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Personal Information</h2>

      <Input
        label="Full Name"
        value={portfolio.name}
        onChange={(e) => setPortfolio({ ...portfolio, name: e.target.value })}
      />

      <Input
        label="Professional Role"
        placeholder="e.g., Frontend Developer, Full Stack Developer"
        value={portfolio.role}
        onChange={(e) => setPortfolio({ ...portfolio, role: e.target.value })}
      />

      <Textarea
        label="Bio"
        placeholder="Write a brief professional bio about yourself..."
        value={portfolio.bio}
        onChange={(e) => setPortfolio({ ...portfolio, bio: e.target.value })}
        className="h-24"
      />

      <Input
        label="Profile Photo URL (Optional)"
        placeholder="https://example.com/photo.jpg"
        value={portfolio.photoUrl || ''}
        onChange={(e) => setPortfolio({ ...portfolio, photoUrl: e.target.value })}
      />

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Social Links (Optional)
        </label>
        <div className="space-y-2">
          {portfolio.socials.map((social, idx) => (
            <div key={idx} className="flex gap-2">
              <select
                value={social.platform}
                onChange={(e) => {
                  const updated = [...portfolio.socials];
                  updated[idx] = { ...social, platform: e.target.value as any };
                  setPortfolio({ ...portfolio, socials: updated });
                }}
                className="px-3 py-2 rounded-lg bg-muted border-2 border-muted text-foreground"
              >
                <option>github</option>
                <option>linkedin</option>
                <option>twitter</option>
                <option>portfolio</option>
                <option>email</option>
              </select>
              <Input
                placeholder="URL"
                value={social.url}
                onChange={(e) => {
                  const updated = [...portfolio.socials];
                  updated[idx] = { ...social, url: e.target.value };
                  setPortfolio({ ...portfolio, socials: updated });
                }}
              />
              <Button
                variant="outline"
                onClick={() => {
                  setPortfolio({
                    ...portfolio,
                    socials: portfolio.socials.filter((_, i) => i !== idx),
                  });
                }}
              >
                ×
              </Button>
            </div>
          ))}
          <Button
            variant="ghost"
            onClick={() => {
              setPortfolio({
                ...portfolio,
                socials: [
                  ...portfolio.socials,
                  { platform: 'github', url: '' },
                ],
              });
            }}
          >
            + Add Social Link
          </Button>
        </div>
      </div>
    </div>
  );

  /**
   * Step 2: Skills
   */
  const SkillsStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Skills & Expertise</h2>

      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          Your Skills
        </label>
        <div className="flex flex-wrap gap-2 mb-4">
          {portfolio.skills.map((skill) => (
            <Badge
              key={skill.id}
              variant="primary"
              removable
              onRemove={() => {
                setPortfolio({
                  ...portfolio,
                  skills: portfolio.skills.filter((s) => s.id !== skill.id),
                });
              }}
            >
              {skill.name} • {skill.level}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2 mb-4">
          <Input
            id="skillName"
            placeholder="JavaScript, React, etc."
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                const input = e.currentTarget;
                if (input.value.trim()) {
                  setPortfolio({
                    ...portfolio,
                    skills: [
                      ...portfolio.skills,
                      {
                        id: generateId(),
                        name: input.value.trim(),
                        level: 'intermediate',
                      },
                    ],
                  });
                  input.value = '';
                }
              }
            }}
          />
          <select
            defaultValue="intermediate"
            className="px-3 py-2 rounded-lg bg-muted border-2 border-muted text-foreground"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            <option value="expert">Expert</option>
          </select>
        </div>
      </div>
    </div>
  );

  /**
   * Step 3: Projects
   */
  const ProjectsStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Projects & Work</h2>

      {portfolio.projects.map((project, idx) => (
        <Card key={project.id} variant="glass">
          <div className="space-y-4">
            <Input
              label="Project Title"
              value={project.title}
              onChange={(e) => {
                const updated = [...portfolio.projects];
                updated[idx] = { ...project, title: e.target.value };
                setPortfolio({ ...portfolio, projects: updated });
              }}
            />

            <Textarea
              label="Description"
              value={project.description}
              onChange={(e) => {
                const updated = [...portfolio.projects];
                updated[idx] = { ...project, description: e.target.value };
                setPortfolio({ ...portfolio, projects: updated });
              }}
            />

            <Input
              label="Technologies (comma-separated)"
              value={project.tech.join(', ')}
              onChange={(e) => {
                const updated = [...portfolio.projects];
                updated[idx] = {
                  ...project,
                  tech: e.target.value.split(',').map((t) => t.trim()),
                };
                setPortfolio({ ...portfolio, projects: updated });
              }}
            />

            <Input
              label="GitHub URL (Optional)"
              value={project.githubUrl || ''}
              onChange={(e) => {
                const updated = [...portfolio.projects];
                updated[idx] = { ...project, githubUrl: e.target.value };
                setPortfolio({ ...portfolio, projects: updated });
              }}
            />

            <Input
              label="Live URL (Optional)"
              value={project.liveUrl || ''}
              onChange={(e) => {
                const updated = [...portfolio.projects];
                updated[idx] = { ...project, liveUrl: e.target.value };
                setPortfolio({ ...portfolio, projects: updated });
              }}
            />

            <Button
              variant="outline"
              onClick={() => {
                setPortfolio({
                  ...portfolio,
                  projects: portfolio.projects.filter(
                    (_, i) => i !== idx
                  ),
                });
              }}
            >
              Remove Project
            </Button>
          </div>
        </Card>
      ))}

      <Button
        variant="ghost"
        onClick={() => {
          setPortfolio({
            ...portfolio,
            projects: [
              ...portfolio.projects,
              {
                id: generateId(),
                title: '',
                description: '',
                tech: [],
              },
            ],
          });
        }}
      >
        + Add Project
      </Button>
    </div>
  );

  /**
   * Step 4: Experience
   */
  const ExperienceStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Experience & Education</h2>

      {portfolio.experience.map((exp, idx) => (
        <Card key={exp.id} variant="glass">
          <div className="space-y-4">
            <Input
              label="Company"
              value={exp.company}
              onChange={(e) => {
                const updated = [...portfolio.experience];
                updated[idx] = { ...exp, company: e.target.value };
                setPortfolio({ ...portfolio, experience: updated });
              }}
            />

            <Input
              label="Position"
              value={exp.role}
              onChange={(e) => {
                const updated = [...portfolio.experience];
                updated[idx] = { ...exp, role: e.target.value };
                setPortfolio({ ...portfolio, experience: updated });
              }}
            />

            <Input
              label="Duration"
              placeholder="e.g., Jan 2022 - Present"
              value={exp.duration}
              onChange={(e) => {
                const updated = [...portfolio.experience];
                updated[idx] = { ...exp, duration: e.target.value };
                setPortfolio({ ...portfolio, experience: updated });
              }}
            />

            <Textarea
              label="Description"
              value={exp.description}
              onChange={(e) => {
                const updated = [...portfolio.experience];
                updated[idx] = { ...exp, description: e.target.value };
                setPortfolio({ ...portfolio, experience: updated });
              }}
            />

            <Button
              variant="outline"
              onClick={() => {
                setPortfolio({
                  ...portfolio,
                  experience: portfolio.experience.filter(
                    (_, i) => i !== idx
                  ),
                });
              }}
            >
              Remove Entry
            </Button>
          </div>
        </Card>
      ))}

      <Button
        variant="ghost"
        onClick={() => {
          setPortfolio({
            ...portfolio,
            experience: [
              ...portfolio.experience,
              {
                id: generateId(),
                company: '',
                role: '',
                duration: '',
                description: '',
              },
            ],
          });
        }}
      >
        + Add Experience
      </Button>
    </div>
  );

  /**
   * Step 5: Theme
   */
  const ThemeStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Choose Your Theme</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(['minimal', 'creative', 'dark', 'glassmorphism'] as Theme[]).map(
          (theme) => (
            <Card
              key={theme}
              variant={portfolio.theme === theme ? 'gradient' : 'glass'}
              className={`cursor-pointer p-8 text-center transition-all ${
                portfolio.theme === theme ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setPortfolio({ ...portfolio, theme })}
            >
              <h3 className="text-xl font-semibold capitalize mb-2">
                {theme}
              </h3>
              <p className="text-foreground/70 text-sm">
                {theme === 'minimal' && 'Clean, simple, professional'}
                {theme === 'creative' && 'Bold, vibrant, artistic'}
                {theme === 'dark' && 'Dark mode optimized, sleek'}
                {theme === 'glassmorphism' && 'Modern glass effect design'}
              </p>
            </Card>
          )
        )}
      </div>

      <div className="bg-muted/50 p-4 rounded-lg">
        <p className="text-sm text-foreground/70">
          Selected theme: <span className="font-semibold capitalize">{portfolio.theme}</span>
        </p>
      </div>
    </div>
  );

  /**
   * Render current step
   */
  const renderStep = () => {
    switch (step) {
      case 'personal':
        return <PersonalInfoStep />;
      case 'skills':
        return <SkillsStep />;
      case 'projects':
        return <ProjectsStep />;
      case 'experience':
        return <ExperienceStep />;
      case 'theme':
        return <ThemeStep />;
    }
  };

  const steps: BuilderStep[] = ['personal', 'skills', 'projects', 'experience', 'theme'];
  const currentIndex = steps.indexOf(step);

  /**
   * Handle save portfolio
   */
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const slug = generateSlug(portfolio.name);
      const response = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...portfolio,
          slug,
          createdAt: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        localStorage.removeItem('portfolioDraft');
        alert('Portfolio saved successfully!');
        window.location.href = `/portfolio/${slug}`;
      } else {
        alert('Failed to save portfolio');
      }
    } catch (error) {
      console.error('Error saving:', error);
      alert('Error saving portfolio');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4">Portfolio Builder</h1>
          <p className="text-foreground/70">
            Step {currentIndex + 1} of {steps.length}: {step.charAt(0).toUpperCase() + step.slice(1)}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-2"
          >
            <Card variant="glass">{renderStep()}</Card>

            {/* Navigation */}
            <div className="flex justify-between gap-4 mt-6">
              <Button
                variant="outline"
                onClick={() => setStep(steps[currentIndex - 1])}
                disabled={currentIndex === 0}
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Previous
              </Button>

              {currentIndex === steps.length - 1 ? (
                <Button onClick={handleSave} isLoading={isSaving}>
                  <Save className="w-5 h-5 mr-2" />
                  Save Portfolio
                </Button>
              ) : (
                <Button
                  onClick={() => setStep(steps[currentIndex + 1])}
                  disabled={currentIndex === steps.length - 1}
                >
                  Next
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              )}
            </div>
          </motion.div>

          {/* Preview Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card variant="glass" className="sticky top-20">
              <h2 className="text-xl font-bold mb-4">Preview</h2>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-foreground/60">Name</p>
                  <p className="font-semibold">{portfolio.name || 'Your Name'}</p>
                </div>

                <div>
                  <p className="text-sm text-foreground/60">Role</p>
                  <p className="font-semibold">{portfolio.role || 'Your Role'}</p>
                </div>

                <div>
                  <p className="text-sm text-foreground/60">Bio</p>
                  <p className="text-sm line-clamp-3">
                    {portfolio.bio || 'Your bio will appear here...'}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-foreground/60">Theme</p>
                  <p className="text-sm font-semibold capitalize">
                    {portfolio.theme}
                  </p>
                </div>

                <div className="border-t border-muted pt-4">
                  <p className="text-xs text-foreground/50">
                    Skills: {portfolio.skills.length}
                  </p>
                  <p className="text-xs text-foreground/50">
                    Projects: {portfolio.projects.length}
                  </p>
                  <p className="text-xs text-foreground/50">
                    Experience: {portfolio.experience.length}
                  </p>
                </div>

                <Button asChild className="w-full" variant="ghost">
                  <Link href={`/portfolio/preview`}>View Live Preview</Link>
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
