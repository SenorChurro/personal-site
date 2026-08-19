import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';

export function Experience() {
  const { t } = useLanguage();

  return (
    <div className="space-y-8">
      {t.experience.map((exp, index) => {
        return (
          <div
            key={index}
            className="group rounded-lg border border-slate-800 bg-slate-900/30 p-6 hover:border-cyan-500/30 hover:bg-slate-900/50 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-2">
                  <Briefcase className="text-cyan-400 mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="text-white group-hover:text-cyan-400 transition-colors">
                      {exp.role}
                    </h3>
                    <h4 className="text-slate-400 mt-1">{exp.company}</h4>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-4 text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-slate-500" />
                <span className="font-mono">{exp.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-slate-500" />
                <span>{exp.location}</span>
              </div>
            </div>

            <p className="text-slate-400 mb-4 leading-relaxed">{exp.description}</p>

            <ul className="space-y-2 mb-4">
              {exp.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1 flex-shrink-0">▹</span>
                  <span className="text-slate-400 leading-relaxed">{achievement}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
