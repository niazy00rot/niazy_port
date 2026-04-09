'use client';

export function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js'],
    },
    {
      title: 'Database',
      skills: ['MySQL', 'PostgreSQL'],
    },
    {
      title: 'Security',
      skills: ['JWT', 'OAuth'],
    },
    {
      title: 'Tools',
      skills: ['Git', 'Linux'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-accent inline-block">
            Skills
          </h2>
          <div className="h-1 w-16 bg-accent mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-card/50 border border-border rounded-lg p-6 hover:border-accent/50 transition-colors group"
            >
              <h3 className="text-xl font-bold text-accent mb-4 group-hover:text-accent/80 transition-colors">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-accent/10 border border-accent/30 rounded-full text-sm text-foreground/80 hover:bg-accent/20 hover:border-accent/60 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
