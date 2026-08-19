import { Briefcase, Calendar, MapPin } from 'lucide-react';

interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export function Experience() {
  const experiences: ExperienceItem[] = [
    {
      company: 'Nerd Ninjas',
      role: 'Senior Game Developer',
      duration: 'Mar 2026 – Present',
      location: 'Remote',
      description:
        'Game developer focused on AI-driven development for projects under NDA. Building AI-assisted engineering workflows, team processes, CI/CD pipelines, and XR experiences.',
      achievements: [
        // AI-Driven Development
        'Developing AI-driven development workflows that integrate agentic tooling into day-to-day engineering, accelerating iteration and code quality.',

        // Team Workflows
        'Designing team workflows and collaboration processes that keep distributed contributors aligned across disciplines.',

        // CI/CD
        'Building CI/CD workflows for automated builds, testing, and deployment across project targets.',

        // XR Development
        'Developing XR features and systems for unannounced projects under NDA.'
      ],
      technologies: [
        'Unity', 'C#', 'XR',
        'AI Tooling', 'Agentic Workflows',
        'CI/CD', 'Team Process Design'
      ]
    },
    {
      company: 'Metatheory.gg',
      role: 'Senior Software Engineer',
      duration: 'Apr 2023 – Jun 2025',
      location: 'Remote / Taiwan (onsite collaboration)',
      description:
        'Hybrid IC + technical lead across Unity, React Native, Supabase, and Nakama. Implemented core gameplay features, built service-backed systems, established engineering standards, and trained cross-functional teams while shaping product direction with founders. Additionally developed AI-driven internal tools, vector-database systems, and autonomous agent workflows.',
      achievements: [
        // Core Implementation + Systems Work
        'Implemented gameplay features and service-backed systems across Unity, React Native, Supabase, and Nakama, integrating social, economy, and interactive data flows.',

        // Gameplay Loops
        'Prototyped gameplay loops—mini-games, interactive creatures, emotive characters, and Twitch-driven behaviors—directly influencing product direction with founders.',

        // AI Systems
        'Developed AI-powered internal tools, vector database pipelines, and autonomous agent workflows that supported data retrieval, automation, and designer workflows.',

        // Engineering Standards & Code Quality
        'Established engineering standards including Microsoft C# Unity guidelines, branching strategies, PR cadence, and trained teams on effective code reviews.',

        // CI/CD Pipelines
        'Built automated Unity and Expo pipelines with CircleCI, covering build targets, signing, provisioning, and multi-environment deployments.',

        // Analytics & Observability
        'Created analytics plans, taught designers how to derive insights safely, and implemented dashboards and observability across Amplitude, Firebase, Posthog, and Sentry.',

        // Agile Process Leadership
        'Delivered Agile/Scrum training for 20+ engineers, artists, and producers—improving estimation, sprint planning, and overall delivery consistency.',

        // Documentation & Cross-Team Alignment
        'Authored engineering documentation and process guides adopted across distributed teams, improving onboarding and collaboration.',

        // Cross-Functional Leadership
        'Facilitated cross-team alignment, protected developers from overwork, and guided technical priorities in a flat startup environment.',

        // Offsites & Organizational Planning
        'Planned and led offsite agendas, coordinated with founders, and facilitated goal-setting sessions across engineering, design, and production.',

        // International Collaboration
        'Strengthened multi-timezone collaboration through recurring onsite work in Taiwan, aligning product, engineering, and leadership teams.'
      ],
      technologies: [
        'Unity', 'React Native', 'Expo',
        'Supabase', 'Nakama', 'TypeScript',
        'Firebase', 'CircleCI', 'Sentry', 'Posthog', 'Amplitude',
        'Vector Databases', 'AI/ML Tooling', 'RAG Pipelines',
        'AWS / GCP', 'Agile', 'Scrum'
      ]
    },
    {
      company: 'Parker Software Solutions',
      role: 'Founder / Lead Engineer',
      duration: 'Jun 2020 – Apr 2023',
      location: 'Remote',
      description:
        'Founded and operated a freelance engineering studio delivering VR features, performance optimization, and full-stack systems work for gaming and experiential clients.',
      achievements: [
        // VR + Gameplay Engineering
        'Led development of revenue-driving cosmetic and gameplay systems for Gym Class (Quest), improving monetization and player engagement.',
        'Optimized Quest performance on constrained hardware, improving framerate stability, memory usage, and overall gameplay feel.',

        // Cost Reduction & Systems Optimization
        'Diagnosed and overhauled VOIP infrastructure, reducing recurring cloud costs by more than $4,000 per month.',

        // Physical Escape Room Engineering
        'Modernized physical escape-room installations using Unity, Arduino, Raspberry Pi, and custom device integrations.',
        'Delivered improved reliability, interactive features, and system upgrades that boosted customer satisfaction and repeat bookings.',
        'Created accessible troubleshooting workflows and documentation for non-technical staff, reducing operational downtime by over 80%.',
        'Provided full technical knowledge transfer to new ownership, documenting system behavior, replacement guidelines, and maintenance procedures.',

        // Remote Collaboration
        'Successfully collaborated with teams across JST/PST/CMT time zones while traveling abroad, ensuring seamless delivery and communication.'
      ],
      technologies: [
        'Unity', 'VR (Meta Quest)', 'C#',
        'VOIP Systems', 'Firebase',
        'Arduino', 'Raspberry Pi',
        'Systems Optimization', 'Technical Documentation'
      ]
    },
    {
      company: 'Wizards of the Coast — MTG Arena',
      role: 'Lead Client Engineer',
      duration: 'Oct 2020 – Oct 2021',
      location: 'Remote',
      description:
        'Led client-side development and live operations for MTG Arena across multiple major set releases. Managed engineers, maintained core systems, coordinated backend migrations, and improved team workflows for a global live-service title.',
      achievements: [
        // Core Feature Work
        'Resolved critical issues in the MTGA deckbuilder and delivered client-side features for multiple set releases including Kaldheim, Strixhaven, AFR, and Innistrad.',

        // Live Team Leadership
        'Led the live client engineering team responsible for new features, bug fixes, and live-service support, including triage, on-call coverage, and prioritization of player-facing issues.',
        'Reorganized the entire live-team backlog, improving visibility, predictability, and execution speed.',

        // Backend Migration & Cross-Team Work
        'Partnered with backend teams to coordinate a major backend migration, ensuring seamless client integration and alignment across engineering, QA, and design.',
        'Trained Unity developers on backend concepts and C# server-side workflows, enabling cross-functional execution during migration.',
        'Walked designers and artists through upcoming migration impacts, ensuring clarity on feature changes and production timelines.',

        // Repository, Tools & Pipeline Ownership
        'Served as GitLab repository maintainer and Perforce workflow owner, improving merge stability, branching patterns, and overall code hygiene.',

        // Release Management & Planning
        'Revamped release scheduling and planning processes, improving predictability across engineering, design, and publishing teams.',
        'Oversaw weekly live content deployments, coordinating cross-functional efforts and reducing release friction.',

        // Team Leadership & Mentorship
        'Managed three client engineers directly—supporting growth, surfacing blockers, and driving continuous improvement across the team.'
      ],
      technologies: [
        'Unity', 'C#', 'GitLab', 'Perforce',
        'Live Ops', 'Agile/Scrum', 'Team Leadership'
      ]
    },
    {
      company: 'Spatialand / Insperience',
      role: 'Lead VR Engineer',
      duration: 'Jun 2017 – Jun 2020',
      location: 'Los Angeles, CA',
      description:
        'Led engineering for VR retail, entertainment, and experiential projects for Walmart, DreamWorks, and other major brands. Owned architecture, backend integrations, team workflows, dev tooling, and large-scale experience deployment.',
      achievements: [
        // Architecture & Core Development
        'Built Walmart’s VR shopping experience, developing secure Node.js APIs that enabled real retail transactions and passed enterprise-level penetration testing.',
        'Engineered the DreamWorks “How to Train Your Dragon” VR attraction using Positron motion chairs, delivering a national touring experience.',
        'Developed in-house Unity VR packages and reusable systems that became the foundation for all subsequent projects.',

        // Workflow & Process Transformation
        'Replaced spreadsheet-based workflows by introducing JIRA and implementing full backlog, roadmap, and sprint structures.',
        'Established Perforce version control from scratch, onboarding the entire studio and creating branching, review, and asset-management workflows.',
        'Trained artists to work directly inside Unity, removing dependency bottlenecks and accelerating production by enabling art-driven implementation.',

        // Multi-Brand VR Experiences
        'Built experiences for Walmart, DreamWorks, Linkin Park, Chanel, Moosejaw, Meta (Oculus/GearVR), and additional high-profile partners.',
        'Developed multiplayer-capable VR experiences and cross-device networking systems.',

        // Tools & External Integrations
        'Created a Unity tablet plugin allowing attendants to control 4+ simultaneous VR game stations, synchronizing states across multiple applications.',
        'Managed outsourced animation vendors, enforcing deliverable standards that prevented costly rework and ensured on-time delivery.',

        // Deployment & Operational Delivery
        'Developed VR products for physical deployment inside Walmart stores, working within spatial constraints and strict retail hardware limitations.',
        'Redesigned documentation, onboarding, and knowledge-sharing processes, reducing new engineer ramp-up time by over 30%.'
      ],
      technologies: [
        'Unity', 'C#', 'VR/AR',
        'Node.js', 'REST APIs',
        'Perforce', 'JIRA',
        'CI/CD', 'Multiplayer VR',
        'Hardware Integrations'
      ]
    },
    {
      company: 'Nicalis (acquired Supervillain Studios)',
      role: 'Gameplay Programmer',
      duration: 'Jul 2016 – May 2017',
      location: 'Santa Ana, CA',
      description:
        'Continued gameplay engineering work after Nicalis acquired Supervillain Studios, contributing to Nintendo Switch launch-window titles.',
      achievements: [
        'Developed gameplay systems for early Nintendo Switch titles ahead of hardware launch.',
        'Extended and maintained gameplay systems inherited from Supervillain projects.'
      ],
      technologies: ['Unity', 'C#', 'C++', 'Nintendo Switch', 'Console Development']
    },
    {
      company: 'Supervillain Studios',
      role: 'Gameplay Programmer',
      duration: 'Dec 2014 – Jul 2016',
      location: 'Santa Ana, CA',
      description:
        'Gameplay programmer supporting major licensed titles and multigen console ports later acquired by Nicalis.',
      achievements: [
        'Ported Disney mobile titles to PS4, PS3, Xbox One, and Xbox 360.',
        'Built core gameplay features later used in Nicalis projects.'
      ],
      technologies: ['Unity', 'C#', 'Console Ports', 'Gameplay Systems']
    }
  ];


  return (
    <div className="space-y-8">
      {experiences.map((exp, index) => {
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
