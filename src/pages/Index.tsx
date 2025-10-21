import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { Contact } from '@/components/Contact';
import { Navigation } from '@/components/Navigation';
import portfolioData from '@/data/portfolio.json';

const Index = () => {
  return (
    <main className="relative">
      <Navigation />
      
      <div id="hero">
        <Hero owner={portfolioData.owner} />
      </div>
      
      <div id="about">
        <About about={portfolioData.about} />
      </div>
      
      <div id="skills">
        <Skills skills={portfolioData.skills} />
      </div>
      
      <Projects projects={portfolioData.projects} />
      
      <div id="contact">
        <Contact contact={portfolioData.contact} email={portfolioData.owner.email} />
      </div>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-muted">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 {portfolioData.owner.name}. All systems operational.
          </p>
          <p className="text-xs text-muted font-mono">
            NOIR MACHINA v1.0.0
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
