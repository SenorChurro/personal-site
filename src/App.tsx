import { useState, useEffect } from 'react';
import { Terminal, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { email_address, linkedin_url, github_url } from './socials';
import { useLanguage } from './i18n/useLanguage';
import type { Language } from './i18n/types';

function LanguageToggle({ className = '' }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  const options: { value: Language; label: string }[] = [
    { value: 'en', label: 'EN' },
    { value: 'ja', label: '日本語' },
  ];

  return (
    <div className={`flex items-center gap-1 font-mono ${className}`}>
      {options.map((option, index) => (
        <span key={option.value} className="flex items-center gap-1">
          {index > 0 && <span className="text-slate-600">/</span>}
          <button
            onClick={() => setLanguage(option.value)}
            className={`transition-colors ${language === option.value
              ? 'text-cyan-400'
              : 'text-slate-400 hover:text-cyan-300'
              }`}
            aria-label={option.value === 'en' ? 'Switch to English' : '日本語に切り替える'}
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);



  useEffect(() => {
    const handleScroll = () => {
      // Update navbar background on scroll
      setScrolled(window.scrollY > 50);

      // Restore original active section setting
      const sections = ['home', 'about', 'experience', 'expertise', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'experience', label: t.nav.experience },
    { id: 'expertise', label: t.nav.expertise },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Fixed Top Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-cyan-500/20 shadow-lg shadow-cyan-500/5'
          : 'bg-transparent'
          }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors group"
            >
              <Terminal size={24} className="group-hover:rotate-12 transition-transform" />
              <span className="font-mono">./portfolio</span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-mono uppercase tracking-wider transition-all relative group ${activeSection === item.id
                    ? 'text-cyan-400'
                    : 'text-slate-400 hover:text-cyan-300'
                    }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-cyan-400 transition-all ${activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                  ></span>
                </button>
              ))}
            </div>

            {/* Social Links - Desktop */}
            <div className="hidden md:flex items-center gap-4">
              <LanguageToggle className="mr-2" />
              <a
                href={github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${email_address}`}
                className="text-slate-400 hover:text-cyan-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-cyan-400 hover:text-cyan-300 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/98 backdrop-blur-md border-b border-cyan-500/20">
            <div className="container mx-auto px-6 py-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left font-mono uppercase tracking-wider transition-colors ${activeSection === item.id ? 'text-cyan-400' : 'text-slate-400'
                    }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex items-center gap-6 pt-4 border-t border-slate-800">
                <LanguageToggle />
                <a
                  href={github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href={linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href={`mailto:${email_address}`}
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="about" className="py-20 bg-slate-950">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-cyan-400 font-mono">01.</span>
                  <h2 className="text-white">{t.sections.about}</h2>
                  <div className="h-px bg-cyan-500/30 flex-1 max-w-xs"></div>
                </div>
              </div>
              <About />
            </div>
          </div>
        </section>

        <section id="experience" className="py-20 bg-black">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-cyan-400 font-mono">02.</span>
                  <h2 className="text-white">{t.sections.experience}</h2>
                  <div className="h-px bg-cyan-500/30 flex-1 max-w-xs"></div>
                </div>
              </div>
              <Experience />
            </div>
          </div>
        </section>

        <section id="expertise" className="py-20 bg-slate-950">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-cyan-400 font-mono">03.</span>
                  <h2 className="text-white">{t.sections.expertise}</h2>
                  <div className="h-px bg-cyan-500/30 flex-1 max-w-xs"></div>
                </div>
              </div>
              <Expertise />
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 bg-black">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-cyan-400 font-mono">04.</span>
                  <h2 className="text-white">{t.sections.contact}</h2>
                  <div className="h-px bg-cyan-500/30 flex-1 max-w-xs"></div>
                </div>
              </div>
              <Contact />
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
