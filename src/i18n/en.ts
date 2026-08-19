import type { Content } from './types';

export const en: Content = {
  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    expertise: 'Expertise',
    contact: 'Contact',
  },
  sections: {
    about: 'About Me',
    experience: 'Experience',
    expertise: 'Expertise',
    contact: 'Get In Touch',
  },
  hero: {
    tagline: 'Technical Leader. Game & Web Developer. Salsa Dancer.',
    intro:
      "Leading teams and building digital experiences. I believe that all modern games require web services support. I architect scalable solutions, mentor developers, and solve complicated problems. I'm also a salsa dancer, and I am a bit of a nerd.",
    cta: 'Get In Touch',
    stats: {
      years: 'Years Experience',
      projects: 'Projects Shipped',
      teamMembers: 'Cross-Functional Team Members Led',
    },
  },
  about: {
    paragraphs: [
      "I'm a game, mobile, and web engineer with over a decade of experience building interactive products across Unity, React Native, and modern web tech. I've led engineering efforts at studios like Metatheory Inc., Insperience, and Wizards of the Coast. I have led teams in both remote and on-site environments, partnering with distributed teams across the U.S. and Asia to ship polished, scalable experiences.",
      "My work blends hands-on development with technical leadership. I focus on improving engineering velocity, building reliable pipelines, and helping teams align around clear product goals. Whether it's architecting gameplay systems, shipping mobile apps, or standing up full CI/CD and analytics workflows, I thrive in environments where technology, creativity, and execution meet.",
    ],
    highlights: [
      'Led game engineering in Unity, VR, and React Native across multiple shipped products',
      'Managed, mentored, and scaled engineering teams across global time zones',
      'Built QA environments, CI/CD systems, analytics pipelines, and dev workflows',
      'Shipped VR, mobile, and live game client features used by millions of players',
      'Experienced in Unity, VR, React Native, C#, C++, React/Next.js, TypeScript, Node, AWS/Azure, Supabase/Firebase/PlayFab/Nakama, and CI/CD stacks',
    ],
  },
  experience: [
    {
      company: 'Nerd Ninjas',
      role: 'Senior Game Developer',
      duration: 'Mar 2026 – Present',
      location: 'Remote',
      description:
        'Game developer focused on AI-driven development for projects under NDA. Building AI-assisted engineering workflows, team processes, CI/CD pipelines, and XR experiences.',
      achievements: [
        // AI-Driven Development
        'Developing AI-driven development workflows that integrate agentic tooling into day-to-day engineering, improving iteration speed and code quality.',

        // Team Workflows
        'Designing team workflows and collaboration processes that keep distributed contributors aligned across disciplines.',

        // CI/CD
        'Building CI/CD workflows for automated builds, testing, and deployment across project targets.',

        // XR Development
        'Developing XR features and systems for unannounced projects under NDA.',
      ],
      technologies: [
        'Unity', 'C#', 'XR',
        'AI Tooling', 'Agentic Workflows',
        'CI/CD', 'Team Process Design',
      ],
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
        'Created analytics plans, taught designers how to derive insights safely, and implemented dashboards and observability across Amplitude, Firebase, PostHog, and Sentry.',

        // Agile Process Leadership
        'Delivered Agile/Scrum training for 20+ engineers, artists, and producers—improving estimation, sprint planning, and overall delivery consistency.',

        // Documentation & Cross-Team Alignment
        'Authored engineering documentation and process guides adopted across distributed teams, improving onboarding and collaboration.',

        // Cross-Functional Leadership
        'Facilitated cross-team alignment, protected developers from overwork, and guided technical priorities in a flat startup environment.',

        // Offsites & Organizational Planning
        'Planned and led offsite agendas, coordinated with founders, and facilitated goal-setting sessions across engineering, design, and production.',

        // International Collaboration
        'Strengthened multi-timezone collaboration through recurring onsite work in Taiwan, aligning product, engineering, and leadership teams.',
      ],
      technologies: [
        'Unity', 'React Native', 'Expo',
        'Supabase', 'Nakama', 'TypeScript',
        'Firebase', 'CircleCI', 'Sentry', 'PostHog', 'Amplitude',
        'Vector Databases', 'AI/ML Tooling', 'RAG Pipelines',
        'AWS / GCP', 'Agile', 'Scrum',
      ],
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
        'Diagnosed and overhauled VoIP infrastructure, reducing recurring cloud costs by more than $4,000 per month.',

        // Physical Escape Room Engineering
        'Modernized physical escape-room installations using Unity, Arduino, Raspberry Pi, and custom device integrations.',
        'Delivered improved reliability, interactive features, and system upgrades that boosted customer satisfaction and repeat bookings.',
        'Created accessible troubleshooting workflows and documentation for non-technical staff, reducing operational downtime by over 80%.',
        'Provided full technical knowledge transfer to new ownership, documenting system behavior, replacement guidelines, and maintenance procedures.',

        // Remote Collaboration
        'Successfully collaborated with teams across JST, PST, and US Central/Mountain time zones while traveling abroad, ensuring seamless delivery and communication.',
      ],
      technologies: [
        'Unity', 'VR (Meta Quest)', 'C#',
        'VoIP Systems', 'Firebase',
        'Arduino', 'Raspberry Pi',
        'Systems Optimization', 'Technical Documentation',
      ],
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
        'Managed three client engineers directly—supporting growth, surfacing blockers, and driving continuous improvement across the team.',
      ],
      technologies: [
        'Unity', 'C#', 'GitLab', 'Perforce',
        'Live Ops', 'Agile/Scrum', 'Team Leadership',
      ],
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
        'Replaced spreadsheet-based workflows by introducing Jira and implementing full backlog, roadmap, and sprint structures.',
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
        'Redesigned documentation, onboarding, and knowledge-sharing processes, reducing new engineer ramp-up time by over 30%.',
      ],
      technologies: [
        'Unity', 'C#', 'VR/AR',
        'Node.js', 'REST API',
        'Perforce', 'Jira',
        'CI/CD', 'Multiplayer VR',
        'Hardware Integrations',
      ],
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
        'Extended and maintained gameplay systems inherited from Supervillain projects.',
      ],
      technologies: ['Unity', 'C#', 'C++', 'Nintendo Switch', 'Console Development'],
    },
    {
      company: 'Supervillain Studios',
      role: 'Gameplay Programmer',
      duration: 'Dec 2014 – Jul 2016',
      location: 'Santa Ana, CA',
      description:
        'Gameplay programmer at a studio later acquired by Nicalis, supporting major licensed titles and multi-gen console ports.',
      achievements: [
        'Ported Disney mobile titles to PS4, PS3, Xbox One, and Xbox 360.',
        'Built core gameplay features later used in Nicalis projects.',
      ],
      technologies: ['Unity', 'C#', 'Console Ports', 'Gameplay Systems'],
    },
  ],
  expertise: [
    {
      title: 'Game Engineering & XR Systems',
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
        'Live Ops, Content Pipelines & Build Automation',
      ],
    },
    {
      title: 'Mobile & Full-Stack Product Development',
      description:
        'Building production-ready applications with modern web/mobile frameworks and scalable backend architectures.',
      skills: [
        'React Native & Expo',
        'React / Next.js / TypeScript',
        'Node.js, REST API Development & Integration',
        'MongoDB, MySQL, PostgreSQL',
        'Cloud Platforms: AWS, GCP, Azure',
        'CI/CD: CircleCI, Jenkins, TeamCity',
        'Monitoring & Observability (Sentry, PostHog, Amplitude)',
        'System Design & End-to-End Architecture',
      ],
    },
    {
      title: 'Technical Leadership & Delivery',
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
        'Technical Documentation & Knowledge Transfer',
      ],
    },
  ],
  contact: {
    intro:
      "I'm always interested in discussing new projects, leadership opportunities, or collaborations in game development and web engineering.",
    availableFor: 'Currently available for:',
    availability: [
      'Technical leadership roles',
      'Consulting & architecture review',
      'Speaking engagements',
    ],
    emailLabel: 'Email',
    locationLabel: 'Location',
    location: 'Orange County, CA / Remote',
  },
  footer: {
    builtWith: 'Built with React & Tailwind',
    privacyLabel: 'Privacy',
    privacyNotice:
      'This site collects no personal data and uses no cookies, analytics, or third-party trackers. Your language preference is saved in your browser only, and the hosting provider may log IP addresses for security. Questions? Just email me.',
  },
};
