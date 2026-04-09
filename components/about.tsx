'use client';

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-accent inline-block">
            About
          </h2>
          <div className="h-1 w-16 bg-accent mt-2"></div>
        </div>

        <div className="space-y-6 text-foreground/80 leading-relaxed">
          <p className="text-lg">
            I&apos;m passionate about backend development and love building real-world systems that solve complex problems. With a strong foundation in secure authentication and authorization, I specialize in creating robust APIs and system architectures that scale.
          </p>

          <p className="text-lg">
            My experience spans across implementing JWT and OAuth authentication mechanisms, designing role-based authorization (RBAC) systems, and architecting secure REST APIs. I believe that great backend engineering is invisible to users but essential to product success.
          </p>

          <p className="text-lg">
            Beyond coding, I&apos;m constantly learning about modern system design patterns, exploring new technologies, and contributing to the developer community. When I&apos;m not building, you&apos;ll find me exploring new frameworks, reading tech blogs, or contributing to open-source projects.
          </p>
        </div>
      </div>
    </section>
  );
}
