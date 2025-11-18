import { useState, useEffect } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled
        ? 'bg-black/95 backdrop-blur-sm border-cyan-500/20 shadow-lg shadow-cyan-500/5'
        : 'bg-transparent border-transparent'
        }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors group"
          >
            <Terminal size={20} className="group-hover:rotate-12 transition-transform" />
            <span className="font-mono">./portfolio</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-slate-300 hover:text-cyan-400 transition-colors font-mono relative group"
            >
              <span className="text-cyan-400/60 mr-1">01.</span>about
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection('experience')}
              className="text-slate-300 hover:text-cyan-400 transition-colors font-mono relative group"
            >
              <span className="text-cyan-400/60 mr-1">02.</span>experience
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection('expertise')}
              className="text-slate-300 hover:text-cyan-400 transition-colors font-mono relative group"
            >
              <span className="text-cyan-400/60 mr-1">03.</span>expertise
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-slate-300 hover:text-cyan-400 transition-colors font-mono relative group"
            >
              <span className="text-cyan-400/60 mr-1">04.</span>projects
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-slate-300 hover:text-cyan-400 transition-colors font-mono relative group"
            >
              <span className="text-cyan-400/60 mr-1">05.</span>contact
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 transition-all group-hover:w-full"></span>
            </button>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-cyan-400"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4 border-t border-cyan-500/20 pt-4">
            <button
              onClick={() => scrollToSection('about')}
              className="text-slate-300 hover:text-cyan-400 transition-colors text-left font-mono"
            >
              <span className="text-cyan-400/60 mr-1">01.</span>about
            </button>
            <button
              onClick={() => scrollToSection('experience')}
              className="text-slate-300 hover:text-cyan-400 transition-colors text-left font-mono"
            >
              <span className="text-cyan-400/60 mr-1">02.</span>experience
            </button>
            <button
              onClick={() => scrollToSection('expertise')}
              className="text-slate-300 hover:text-cyan-400 transition-colors text-left font-mono"
            >
              <span className="text-cyan-400/60 mr-1">03.</span>expertise
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-slate-300 hover:text-cyan-400 transition-colors text-left font-mono"
            >
              <span className="text-cyan-400/60 mr-1">04.</span>projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-slate-300 hover:text-cyan-400 transition-colors text-left font-mono"
            >
              <span className="text-cyan-400/60 mr-1">05.</span>contact
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 w-full font-mono"
            >
              contact_me()
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}
