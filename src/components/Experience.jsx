export default function Experience() {
  const experiences = [
    {
      role: "Fresher – Open to SDE / Frontend Roles",
      company: "Actively looking for internships & full-time opportunities",
      period: "2025",
      details:
        "Focused on strengthening DSA, system fundamentals and building real-world web projects using React and modern tooling.",
    },
    {
      role: "Academic Projects",
      company: "KIIT, Bhubaneswar",
      period: "2023 – 2025",
      details:
        "Completed multiple team projects including a Food Delivery Website and Flight Route Optimization tool using C++ and graph algorithms.",
    },
  ];

  return (
    <section id="experience" className="section fade-up">
      <h2 className="section-title">Experience</h2>
      <div className="cards-list">
        {experiences.map((exp) => (
          <article key={exp.role} className="card">
            <h3 className="card-title">{exp.role}</h3>
            <p className="card-meta">
              {exp.company} • {exp.period}
            </p>
            <p>{exp.details}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
