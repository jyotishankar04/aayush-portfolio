function Contact() {
  const contactMethods = [
    {
      icon: "📞",
      label: "Phone",
      value: "+91-9546761129",
      href: "tel:+919546761129"
    },
    {
      icon: "📧",
      label: "Email",
      value: "kr.ayush0603@gmail.com",
      href: "mailto:kr.ayush0603@gmail.com"
    },
    {
      icon: "🔗",
      label: "LinkedIn",
      value: "linkedin.com/in/ayush-gupta-6256452b9",
      href: "https://linkedin.com/in/ayush-gupta-6256452b9"
    },
    {
      icon: "🐙",
      label: "GitHub",
      value: "github.com/krayush06",
      href: "https://github.com/krayush06"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="animate-fade-up-delay">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="relative inline-block">
              Contact Me
              <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-primary rounded-full" />
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="p-6 border border-border rounded-xl bg-card shadow-sm">
                <h3 className="text-xl font-semibold mb-4">Let's connect</h3>
                <p className="text-muted-foreground">
                  I'm always open to discussing new opportunities, interesting projects,
                  or just having a chat about technology. Feel free to reach out!
                </p>
              </div>

              <div className="p-6 border border-border rounded-xl bg-card shadow-sm">
                <h4 className="font-semibold mb-4">Availability</h4>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <div>
                    <span className="text-sm font-medium">Open to opportunities</span>
                    <p className="text-xs text-muted-foreground mt-1">
                      Internships & full-time roles
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <a
                  key={method.label}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 border border-border rounded-xl bg-card shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/50 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl group-hover:scale-110 transition-transform duration-200">
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium group-hover:text-primary transition-colors">
                        {method.label}
                      </div>
                      <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                        {method.value}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="text-center mt-16 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Ayush Kumar Gupta. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Built with React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;