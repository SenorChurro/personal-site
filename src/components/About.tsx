import { useLanguage } from '../i18n/useLanguage';

export function About() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6 mb-12">
      {t.about.paragraphs.map((paragraph, index) => (
        <p key={index} className="text-slate-300 leading-relaxed">
          {paragraph}
        </p>
      ))}

      <div className="pt-4 space-y-3">
        {t.about.highlights.map((highlight, index) => (
          <div key={index} className="flex items-start gap-3 group">
            <div className="text-cyan-400 mt-1">▹</div>
            <p className="text-slate-400 group-hover:text-slate-300 transition-colors">
              {highlight}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
