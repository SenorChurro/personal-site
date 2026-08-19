import { Mail, MapPin, Terminal } from 'lucide-react';
import { email_address } from '../socials';
import { useLanguage } from '../i18n/useLanguage';

export function Contact() {
  const { t } = useLanguage();

  return (
    <div className="max-w-xl">
      <div className="mb-8">
        <p className="text-slate-400 leading-relaxed mb-6">
          {t.contact.intro}
        </p>

        <div className="inline-block border border-cyan-500/30 rounded-lg p-4 bg-slate-900/30 font-mono mb-6">
          <div className="flex items-center gap-2 text-cyan-400 mb-2">
            <Terminal size={16} />
            <span className="text-slate-500">{t.contact.availableFor}</span>
          </div>
          <div className="space-y-1 text-slate-300 ml-6">
            {t.contact.availability.map((item, index) => (
              <div key={index} className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex items-start gap-4 p-4 rounded-lg border border-slate-800 bg-slate-900/30 hover:border-cyan-500/30 transition-colors">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Mail className="text-cyan-400" size={20} />
          </div>
          <div>
            <p className="text-slate-500 mb-1">{t.contact.emailLabel}</p>
            <a
              href={`mailto:${email_address}`}
              className="text-white hover:text-cyan-400 transition-colors"
            >
              {email_address}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-lg border border-slate-800 bg-slate-900/30 hover:border-cyan-500/30 transition-colors">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <MapPin className="text-cyan-400" size={20} />
          </div>
          <div>
            <p className="text-slate-500 mb-1">{t.contact.locationLabel}</p>
            <p className="text-white">{t.contact.location}</p>
          </div>
        </div>
      </div>
      <div style={{ height: '50px' }}></div>
    </div>
  );
}
