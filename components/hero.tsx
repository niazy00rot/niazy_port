'use client';

import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <div className="inline-block mb-6 px-4 py-1.5 bg-accent/10 border border-accent/30 rounded-full">
          <p className="text-sm text-accent font-medium">Welcome to my portfolio</p>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-pretty">
          Hi, I&apos;m <span className="text-accent">Ahmed Niazy</span>
        </h1>

        <p className="text-xl sm:text-2xl text-foreground/70 mb-6 leading-relaxed text-pretty">
          Fullstack Developer specializing in backend systems, authentication, and scalable APIs
        </p>

        <p className="text-lg text-foreground/60 mb-12 leading-relaxed max-w-2xl mx-auto text-pretty">
          I build secure and scalable web applications with a strong focus on backend architecture, authentication, and system design.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            onClick={() => scrollToSection('projects')}
            className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-base h-auto"
          >
            View Projects
          </Button>
          <Button
            onClick={() => scrollToSection('contact')}
            variant="outline"
            className="px-8 py-6 text-base h-auto border-accent/30 hover:border-accent hover:bg-accent/5"
          >
            Contact Me
          </Button>
        </div>

        <button
          onClick={() => scrollToSection('about')}
          className="animate-bounce"
          aria-label="Scroll down"
        >
          <ArrowDown className="w-6 h-6 text-accent/60 hover:text-accent transition-colors" />
        </button>
      </div>
    </section>
  );
}
