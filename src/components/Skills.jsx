function Skills() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["C", "C++", "Java", "C#", "SQL"]
    },
    {
      category: "Frontend Technologies",
      skills: ["HTML", "CSS", "Tailwind CSS", "React.js"]
    },
    {
      category: "Core CS Fundamentals",
      skills: ["DSA", "DBMS", "OS", "Computer Networks", "OOP"]
    },
    {
      category: "Tools & Others",
      skills: ["Git", "GitHub"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="relative inline-block">
              Technical Skills
              <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-primary rounded-full" />
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={category.category}
                className="animate-fade-up-delay"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6 border border-border rounded-xl bg-card shadow-sm h-full">
                  <h3 className="text-xl font-semibold mb-6 flex items-center">
                    <div className="w-3 h-3 bg-primary rounded-full mr-3" />
                    {category.category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 border border-border rounded-full text-sm font-medium hover:bg-accent hover:border-primary/50 transition-all duration-200 hover:scale-105"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;