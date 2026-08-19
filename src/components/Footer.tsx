import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { github_url, linkedin_url, email_address } from '../socials';
import { useLanguage } from '../i18n/useLanguage';

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black py-12 border-t border-cyan-500/20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cyan-500/5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 text-cyan-400 mb-2 justify-center md:justify-start">
                <Terminal size={20} />
                <span className="font-mono">./portfolio</span>
              </div>
              <p className="text-slate-500 font-mono">
                © {currentYear} · {t.footer.builtWith}
              </p>
            </div>

            <div className="flex items-center gap-6">
              <a
                href={github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-cyan-400 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-cyan-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${email_address}`}
                className="text-slate-500 hover:text-cyan-400 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/60">
            <p className="text-slate-600 text-sm leading-relaxed text-center md:text-left max-w-3xl">
              <span className="text-slate-500 font-mono">{t.footer.privacyLabel}:</span>{' '}
              {t.footer.privacyNotice}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
