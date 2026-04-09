'use client';

import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-accent inline-block">
            Contact
          </h2>
          <div className="h-1 w-16 bg-accent mt-2"></div>
        </div>

        <p className="text-lg text-foreground/70 mb-12 leading-relaxed">
          I&apos;m always interested in hearing about new projects and opportunities. Feel free to reach out through any of the channels below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          <a href="mailto:ae8985145@gmail.com" className="group">
            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-all">
              <Mail className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Email</h3>
              <p className="text-foreground/60 group-hover:text-foreground/80 transition-colors">
                ae8985145@gmail.com
              </p>
            </div>
          </a>

          <a
            href="https://github.com/niazy00rot"
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-all">
              <Github className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-foreground mb-2">GitHub</h3>
              <p className="text-foreground/60 group-hover:text-foreground/80 transition-colors">
                @niazy00rot
              </p>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/ahmed-niazy" target="_blank" rel="noopener noreferrer" className="group">
            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-all">
              <Linkedin className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-foreground mb-2">LinkedIn</h3>
              <p className="text-foreground/60 group-hover:text-foreground/80 transition-colors">
                Ahmed Niazy
              </p>
            </div>
          </a>

          <a href="tel:201092688458" className="group">
            <div className="bg-card border border-border rounded-lg p-6 hover:border-accent/50 transition-all">
              <Phone className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Phone</h3>
              <p className="text-foreground/60 group-hover:text-foreground/80 transition-colors">
                +20 109 2688 458
              </p>
            </div>
          </a>
        </div>

        <div className="bg-card/50 border border-border rounded-lg p-8">
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent transition-colors text-foreground"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent transition-colors text-foreground"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-accent transition-colors text-foreground resize-none"
                placeholder="Your message..."
              ></textarea>
            </div>

            <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
