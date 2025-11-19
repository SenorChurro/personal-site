import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

export function Hero() {
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = 'Technical Leader. Game & Web Developer. Salsa Dancer.';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.substring(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(timer);
      clearInterval(cursorTimer);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative bg-black overflow-hidden pt-20"
    >
      {/* Background with subtle glow */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-black"></div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-6">
            <div className="min-h-[60px]">
              <h1 className="text-cyan-400 font-bold mb-4 leading-tight text-hero-h1">
                Brian Parker
              </h1>
              <h2 className="text-cyan-400 font-mono text-hero-h2">
                {text}
                {showCursor && <span className="text-cyan-400">|</span>}
              </h2>
            </div>

            <p className="text-slate-400 max-w-2xl leading-relaxed">
              Leading teams and building digital experiences. I believe that all modern games require web services support.
              I architect scalable solutions, mentor developers, and find solutions to complicated problems.
              I'm also a salsa dancer, and I am a bit of a nerd.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-6">
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-cyan-500 hover:bg-cyan-600 text-black border-2 border-cyan-400 shadow-lg shadow-cyan-500/50"
              >
                Get In Touch
              </Button>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-cyan-500/20 max-w-2xl">
              <div>
                <div className="text-cyan-400 mb-1">14+</div>
                <div className="text-slate-500 font-mono">Years Experience</div>
              </div>
              <div>
                <div className="text-cyan-400 mb-1">12+</div>
                <div className="text-slate-500 font-mono">Projects Shipped</div>
              </div>
              <div>
                <div className="text-cyan-400 mb-1">25+</div>
                <div className="text-slate-500 font-mono">Cross-Functional Team Members Led</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cyan-400 hover:text-cyan-300 transition-all animate-bounce"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
