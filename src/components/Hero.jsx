// Hero.jsx
import React from 'react';

function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative px-6 pt-20 overflow-hidden"
    >
      {/* Background Gradient Blob */}
      <div className="absolute top-20 right-0 -z-10 opacity-20 transform translate-x-1/2">
        <div className="w-[500px] h-[500px] bg-primary rounded-full blur-3xl filter" />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text */}
        <div className="text-center md:text-left space-y-6 animate-fade-up">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-border bg-muted/50 text-sm mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
            Available for opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
            Ayush Kumar
            <span className="block text-primary mt-2">Gupta</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-6">
            B.Tech IT | Full Stack Developer | DSA Enthusiast
          </p>
          
          <p className="text-lg text-muted-foreground">
            Kalinga Institute of Industrial Technology, Bhubaneswar
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mt-8">
            <a
              href="#projects"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
            >
              View Projects
            </a>
            <a
              href="/Ayush_Kumar_Gupta_Resume.pdf"
              className="px-8 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-all duration-300 hover:scale-105 active:scale-95"
              download
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="relative animate-fade-up-delay order-first md:order-last flex justify-center">
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            {/* Rotating border effect */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-[spin_10s_linear_infinite]" />
            
            {/* Main Image Container */}
            <div className="absolute inset-4 rounded-full overflow-hidden border-4 border-background shadow-2xl">
              {/* REPLACE '/profile-pic.jpg' WITH YOUR ACTUAL IMAGE PATH */}
              <img 
                src="/public/hero-profile-image.png" 
                alt="Ayush Kumar Gupta" 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            
            {/* Floating Tech Badges (Optional Decoration) */}
            <div className="absolute -bottom-4 -right-4 bg-card p-3 rounded-xl shadow-lg border border-border animate-bounce">
              <span className="text-2xl">⚡</span>
            </div>
            <div className="absolute -top-4 -left-4 bg-card p-3 rounded-xl shadow-lg border border-border animate-bounce" style={{ animationDelay: '1s' }}>
              <span className="text-2xl">💻</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-border rounded-full flex justify-center">
          <div className="w-1 h-3 bg-border rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
}

export default Hero;