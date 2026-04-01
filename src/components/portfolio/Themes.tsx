/**
 * Portfolio Viewer Themes
 * Different theme renderers for portfolio display
 */

import { PortfolioData } from '@/lib/types';
import { ExternalLink, GitBranch } from 'lucide-react';

/**
 * Minimal Theme
 */
export function MinimalTheme({ portfolio }: { portfolio: PortfolioData }) {
  return (
    <div className="bg-white text-black min-h-screen">
      {/* Header */}
      <header className="border-b border-black/10 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-2">{portfolio.name}</h1>
          <p className="text-2xl text-black/70 mb-4">{portfolio.role}</p>
          <p className="text-lg text-black/60 max-w-2xl">{portfolio.bio}</p>

          {/* Socials */}
          <div className="flex gap-4 mt-6">
            {portfolio.socials.map((social, i) => (
              <a
                key={i}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-black hover:text-black/60 transition-colors underline text-sm"
              >
                {social.platform}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Skills */}
      {portfolio.skills.length > 0 && (
        <section className="py-12 border-b border-black/10">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-6">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {portfolio.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-3 py-1 border border-black/20 rounded text-sm"
                >
                  {skill.name} • {skill.level}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      {portfolio.projects.length > 0 && (
        <section className="py-12 border-b border-black/10">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-6">Projects</h2>
            <div className="space-y-8">
              {portfolio.projects.map((project) => (
                <div key={project.id}>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-black/70 mb-4">{project.description}</p>
                  <div className="flex gap-2 flex-wrap mb-4">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-sm text-black/60">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-black hover:text-black/60 transition-colors"
                      >
                        <GitBranch className="w-4 h-4" /> GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-black hover:text-black/60 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" /> Live
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {portfolio.experience.length > 0 && (
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-6">Experience</h2>
            <div className="space-y-8">
              {portfolio.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between mb-2">
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <span className="text-black/60">{exp.duration}</span>
                  </div>
                  <p className="text-black/70 mb-2">{exp.company}</p>
                  <p className="text-black/60">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-black/10 py-8 text-center text-black/50">
        <p>
          © {new Date().getFullYear()} {portfolio.name}. Built with PortYou.
        </p>
      </footer>
    </div>
  );
}

/**
 * Dark Theme
 */
export function DarkTheme({ portfolio }: { portfolio: PortfolioData }) {
  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Header */}
      <header className="border-b border-primary/20 py-16 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {portfolio.name}
          </h1>
          <p className="text-2xl text-foreground/70 mb-4">{portfolio.role}</p>
          <p className="text-lg text-foreground/60 max-w-2xl">{portfolio.bio}</p>

          {/* Socials */}
          <div className="flex gap-4 mt-6">
            {portfolio.socials.map((social, i) => (
              <a
                key={i}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary-light transition-colors text-sm font-medium underline"
              >
                {social.platform}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Skills */}
      {portfolio.skills.length > 0 && (
        <section className="py-16 border-b border-primary/10">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-8">Skills & Expertise</h2>
            <div className="flex flex-wrap gap-3">
              {portfolio.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-sm text-primary"
                >
                  {skill.name} • {skill.level}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      {portfolio.projects.length > 0 && (
        <section className="py-16 border-b border-primary/10">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-8">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolio.projects.map((project) => (
                <div
                  key={project.id}
                  className="p-6 rounded-lg bg-muted border border-primary/20 hover:border-primary/40 transition-all"
                >
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className="text-foreground/70 mb-4 text-sm">
                    {project.description}
                  </p>
                  <div className="flex gap-1 flex-wrap mb-4">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:text-primary-light transition-colors text-sm"
                      >
                        <GitBranch className="w-4 h-4" /> GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary hover:text-primary-light transition-colors text-sm"
                      >
                        <ExternalLink className="w-4 h-4" /> Live
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {portfolio.experience.length > 0 && (
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-3xl font-bold mb-8">Experience</h2>
            <div className="space-y-6">
              {portfolio.experience.map((exp, idx) => (
                <div key={exp.id} className="flex gap-6">
                  <div className="w-1 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <h3 className="text-lg font-bold">{exp.role}</h3>
                      <span className="text-foreground/60 text-sm">{exp.duration}</span>
                    </div>
                    <p className="text-primary font-semibold mb-2">{exp.company}</p>
                    <p className="text-foreground/70">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-primary/10 py-8 px-6 text-center text-foreground/50">
        <p>© {new Date().getFullYear()} {portfolio.name}. Built with PortYou.</p>
      </footer>
    </div>
  );
}

/**
 * Glassmorphism Theme
 */
export function GlassmorphismTheme({ portfolio }: { portfolio: PortfolioData }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="glass-lg max-w-4xl mx-auto mt-8 rounded-2xl overflow-hidden">
        <div className="p-12">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {portfolio.name}
          </h1>
          <p className="text-2xl text-foreground/70 mb-4">{portfolio.role}</p>
          <p className="text-lg text-foreground/60 max-w-2xl mb-6">{portfolio.bio}</p>

          {/* Socials */}
          <div className="flex gap-3 flex-wrap">
            {portfolio.socials.map((social, i) => (
              <a
                key={i}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass px-4 py-2 rounded-lg text-sm font-medium text-primary hover:bg-primary/10 transition-all"
              >
                {social.platform}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        {/* Skills */}
        {portfolio.skills.length > 0 && (
          <div className="glass-lg rounded-2xl p-8">
            <h2 className="text-3xl font-bold mb-6">Skills</h2>
            <div className="flex flex-wrap gap-3">
              {portfolio.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="glass px-4 py-2 rounded-lg text-sm text-primary border border-primary/30"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {portfolio.projects.length > 0 && (
          <div className="glass-lg rounded-2xl p-8">
            <h2 className="text-3xl font-bold mb-6">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {portfolio.projects.map((project) => (
                <div key={project.id} className="glass rounded-lg p-6">
                  <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                  <p className="text-foreground/70 text-sm mb-3">
                    {project.description}
                  </p>
                  <div className="flex gap-2 mb-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
                      >
                        <GitBranch className="w-4 h-4" />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline"
                      >
                        Live
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {portfolio.experience.length > 0 && (
          <div className="glass-lg rounded-2xl p-8">
            <h2 className="text-3xl font-bold mb-6">Experience</h2>
            <div className="space-y-4">
              {portfolio.experience.map((exp) => (
                <div key={exp.id} className="glass rounded-lg p-6">
                  <h3 className="font-bold text-lg">{exp.role}</h3>
                  <p className="text-primary text-sm">{exp.company}</p>
                  <p className="text-foreground/60 text-sm">{exp.duration}</p>
                  <p className="text-foreground/70 text-sm mt-2">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-8 px-6 text-foreground/50">
        <p>© {new Date().getFullYear()} {portfolio.name}. Built with PortYou.</p>
      </footer>
    </div>
  );
}

/**
 * Creative Theme
 */
export function CreativeTheme({ portfolio }: { portfolio: PortfolioData }) {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary opacity-20"></div>
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-0">
        {/* Hero */}
        <section className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-3xl text-center">
            <h1 className="text-7xl font-black mb-4 leading-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              {portfolio.name}
            </h1>
            <p className="text-4xl font-bold mb-6 text-white">{portfolio.role}</p>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">{portfolio.bio}</p>

            <div className="flex justify-center gap-4 mt-8 flex-wrap">
              {portfolio.socials.map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all font-semibold"
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        {portfolio.skills.length > 0 && (
          <section className="py-20 px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-5xl font-black mb-12">Tech Stack</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {portfolio.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-6 border-2 border-primary/50 hover:border-primary transition-all"
                  >
                    <p className="font-bold text-lg">{skill.name}</p>
                    <p className="text-primary text-sm capitalize">{skill.level}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Projects */}
        {portfolio.projects.length > 0 && (
          <section className="py-20 px-6 bg-white/5">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-5xl font-black mb-12">Featured Work</h2>
              <div className="space-y-8">
                {portfolio.projects.map((project, idx) => (
                  <div
                    key={project.id}
                    className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
                      idx % 2 === 1 ? 'md:grid-cols-2 md:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    <div className="bg-white/10 aspect-video rounded-lg border border-primary/50 flex items-center justify-center">
                      <span className="text-white/50">Project Preview</span>
                    </div>
                    <div>
                      <h3 className="text-4xl font-black mb-4">
                        {project.title}
                      </h3>
                      <p className="text-xl text-white/70 mb-6">
                        {project.description}
                      </p>
                      <div className="flex gap-2 flex-wrap mb-6">
                        {project.tech.map((t, i) => (
                          <span key={i} className="text-sm font-semibold px-3 py-1 bg-primary text-black">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary font-bold hover:underline"
                          >
                            View Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary font-bold hover:underline"
                          >
                            Live Site
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="py-8 text-center text-white/50 border-t border-white/10">
          <p>© {new Date().getFullYear()} {portfolio.name}. Built with PortYou.</p>
        </footer>
      </div>
    </div>
  );
}
