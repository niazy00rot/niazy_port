'use client';

import { Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Projects() {
  const projects = [
    {
      title: 'PRONR - Project Management System',
      description:
        'A multi-user project management system designed to manage team collaboration with secure role-based access control.',
      features: [
        'JWT-based authentication',
        'Role-based authorization (RBAC)',
        'Project ownership and team management',
        'Secure REST API design',
      ],
      tech: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT'],
      github: 'https://github.com/niazy00rot/pronr',
      demo: null,
    },
    {
      title: 'GameStage - Gaming Competition Platform',
      description:
        'A web platform for managing gaming competitions and tournaments with user participation tracking.',
      features: [
        'Competition creation and management',
        'User participation system',
        'Event organization',
        'Tournament brackets',
      ],
      tech: ['Node.js', 'Express.js', 'PostgreSQL'],
      github: 'https://github.com/niazy00rot/gamestage',
      demo: null,
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-accent inline-block">
            Projects
          </h2>
          <div className="h-1 w-16 bg-accent mt-2"></div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-card border border-border rounded-lg p-6 sm:p-8 hover:border-accent/50 transition-all group"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h3>

              <p className="text-foreground/70 mb-4">
                {project.description}
              </p>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-accent mb-3 uppercase tracking-wide">
                  Key Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-foreground/70">
                      <span className="text-accent mt-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground/50 mb-3 uppercase tracking-wide">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-accent/10 border border-accent/30 rounded text-sm text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-accent/30 hover:border-accent hover:bg-accent/5"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
