import { Gamepad2, Globe, Users } from 'lucide-react';

export function Expertise() {
  const expertiseAreas = [
    {
      title: 'Game Engineering & XR Systems',
      icon: Gamepad2,
      description:
        'Engineering gameplay systems, VR/XR interactions, and cross-platform experiences across mobile, console, and headset devices.',
      skills: [
        'Unity (VR, Mobile, Console)',
        'C# / C++ Gameplay Engineering',
        'XR Interaction & Spatial Design',
        'Multiplayer & Crossplay Systems',
        'Profiling & Performance Optimization (Quest/Mobile)',
        'Platform Ports (PlayStation, Xbox, Nintendo Switch)',
        'Backend-Integrated Game Features (Nakama, PlayFab, Firebase)',
        'Live Ops, Content Pipelines & Build Automation'
      ],
    },
    {
      title: 'Mobile & Full-Stack Product Development',
      icon: Globe,
      description:
        'Building production-ready applications with modern web/mobile frameworks and scalable backend architectures.',
      skills: [
        'React Native & Expo',
        'React / Next.js / TypeScript',
        'Node.js, REST APIs Development & Integration',
        'MongoDB, MySQL, PostgreSQL',
        'Cloud Platforms: AWS, GCP, Azure',
        'CI/CD: CircleCI, Jenkins, TeamCity',
        'Monitoring & Observability (Sentry.io, Posthog, Amplitude)',
        'System Design & End-to-End Architecture'
      ],
    },
    {
      title: 'Technical Leadership & Delivery',
      icon: Users,
      description:
        'Leading engineers, improving team velocity, and driving technical direction for live games and high-impact products.',
      skills: [
        'Team Leadership & Mentorship',
        'Agile Practices & Sprint Structuring',
        'Technical Roadmapping & Prioritization',
        'Cross-Functional Collaboration (Design/QA/Publishing)',
        'Release Management & CI/CD Governance',
        'Engineering Standards & Code Review Culture',
        'Remote & Global Team Coordination (US/Europe/Asia)',
        'Technical Documentation & Knowledge Transfer'
      ],
    },
  ];
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {expertiseAreas.map((area, index) => {
        const Icon = area.icon;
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
