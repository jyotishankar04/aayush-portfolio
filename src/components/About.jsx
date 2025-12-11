function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="relative inline-block">
              About Me
              <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-primary rounded-full" />
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <div className="p-6 border border-border rounded-xl bg-card shadow-sm">
                <p className="text-lg leading-relaxed">
                  I am an Information Technology undergraduate at KIIT, Bhubaneswar. 
                  I am interested in Full Stack Development, Data Structures & Algorithms, 
                  and building real-world software projects using React and C++.
                </p>
              </div>
              
              <div className="p-6 border border-border rounded-xl bg-card shadow-sm">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 rounded-lg bg-primary/5">
                    <div className="text-3xl font-bold text-primary">8.32</div>
                    <div className="text-sm text-muted-foreground mt-2">CGPA</div>
                  </div>
                  <div className="text-center p-4 rounded-lg bg-primary/5">
                    <div className="text-3xl font-bold text-primary">190+</div>
                    <div className="text-sm text-muted-foreground mt-2">LeetCode Problems</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 border border-border rounded-xl bg-card shadow-sm">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <span className="w-3 h-3 bg-primary rounded-full mr-3" />
                  Current Focus
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 shrink-0" />
                    <span>Building full-stack applications</span>
                  </li>
                  <li className="flex items-start">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 shrink-0" />
                    <span>Advanced Data Structures & Algorithms</span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 shrink-0" />
                    <span>System Design fundamentals</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 border border-border rounded-xl bg-card shadow-sm">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <span className="w-3 h-3 bg-primary rounded-full mr-3" />
                  Learning Journey
                </h3>
                <p className="text-sm text-muted-foreground">
                  Currently expanding knowledge in backend development with Node.js 
                  and exploring cloud technologies while actively solving competitive 
                  programming challenges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;