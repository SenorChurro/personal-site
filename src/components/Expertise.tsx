import { Gamepad2, Globe, Users } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';

// Icons are positional: one per expertise area, in the same order as the content arrays.
const areaIcons = [Gamepad2, Globe, Users];

export function Expertise() {
  const { t } = useLanguage();

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {t.expertise.map((area, index) => {
        const Icon = areaIcons[index] ?? Gamepad2;
        return (
          <div
            key={index}
            className="border border-slate-800 rounded-lg p-8 bg-slate-900/30 hover:border-cyan-500/30 hover:bg-slate-900/50 transition-all group"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 group-hover:bg-cyan-500/20 transition-colors">
                <Icon className="text-cyan-400" size={24} />
              </div>
            </div>

            <h3 className="text-white mb-2 group-hover:text-cyan-400 transition-colors">
              {area.title}
            </h3>

            <p className="text-slate-400 mb-6 leading-relaxed">
              {area.description}
            </p>

            <div className="space-y-2">
              {area.skills.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className="flex items-start gap-2 text-slate-300"
                >
                  <span className="text-cyan-400 mt-1 flex-shrink-0">▹</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
