export interface CredentialTimelineItem {
    description: string;
    href?: string;
    organization: string;
    period: string;
    title: string;
}

export interface CredentialSkill {
    description: string;
    name: string;
    value: string;
}

export interface CredentialRecognition {
    description: string;
    href: string;
    name: string;
    value: string;
}

export interface CredentialSocialLink {
    href: string;
    icon: string;
    label: string;
}

export const CREDENTIAL_PROFILE = {
    name: "Daniels KAJUGA",
    username: "@kajugadaniels",
    location: "Kigali, Rwanda",
    headline: "Software Engineer & Full-Stack Developer",
    summary:
        "I am a software engineer and full-stack developer based in Kigali, Rwanda. I build reliable web applications, mobile products, backend services, APIs, database-driven systems, and software platforms that solve practical problems.",
    approach:
        "My work spans frontend engineering, backend development, database architecture, API integration, deployment workflows, and product implementation. I focus on maintainable code, dependable systems, clear collaboration, and software that creates measurable value.",
    githubUrl: "https://github.com/kajugadaniels",
    linkedinUrl: "https://www.linkedin.com/in/kajuga-daniels",
    linkedinExperienceUrl:
        "https://www.linkedin.com/in/kajuga-daniels/details/experience",
    linkedinEducationUrl:
        "https://www.linkedin.com/in/kajuga-daniels/details/education",
    rankingUrl:
        "https://user-badge.committers.top/rwanda_private/kajugadaniels",
} as const;

export const CREDENTIAL_EXPERIENCE: CredentialTimelineItem[] = [
    {
        period: "Current",
        title: "Software Engineer & Full-Stack Developer",
        organization: "NEXCODE Africa",
        description:
            "Contributing to the development of web applications, mobile products, backend systems, APIs, and software platforms for organisations across different industries.",
        href: CREDENTIAL_PROFILE.linkedinExperienceUrl,
    },
    {
        period: "Ongoing",
        title: "Open-Source Software Developer",
        organization: "GitHub",
        description:
            "Building and maintaining public software projects across frontend development, backend engineering, mobile applications, developer tooling, and product-focused systems.",
        href: CREDENTIAL_PROFILE.githubUrl,
    },
];

export const CREDENTIAL_EDUCATION: CredentialTimelineItem[] = [
    {
        period: "Professional profile",
        title: "Education History",
        organization: "LinkedIn",
        description:
            "View my complete education history, qualifications, institutions, fields of study, and attendance dates through the education section of my LinkedIn profile.",
        href: CREDENTIAL_PROFILE.linkedinEducationUrl,
    },
    {
        period: "Continuous",
        title: "Software Engineering Development",
        organization: "Independent and project-based learning",
        description:
            "Continuously developing practical expertise through production software projects, open-source work, technical experimentation, collaboration, and applied problem-solving.",
        href: CREDENTIAL_PROFILE.githubUrl,
    },
];

export const CREDENTIAL_SKILLS: CredentialSkill[] = [
    {
        value: "Core",
        name: "TypeScript & JavaScript",
        description:
            "Developing typed frontend and backend applications with modern JavaScript ecosystems.",
    },
    {
        value: "Full stack",
        name: "React & Next.js",
        description:
            "Building responsive interfaces, server-rendered applications, reusable components, and application workflows.",
    },
    {
        value: "Backend",
        name: "NestJS & REST APIs",
        description:
            "Designing modular backend services, authentication workflows, APIs, and business logic.",
    },
    {
        value: "Data",
        name: "Prisma & SQL",
        description:
            "Working with relational databases, schema design, migrations, queries, and application data access.",
    },
    {
        value: "Mobile",
        name: "Flutter",
        description:
            "Developing cross-platform mobile applications and integrating device and platform services.",
    },
    {
        value: "Workflow",
        name: "Git & GitHub",
        description:
            "Using collaborative version control, pull requests, code review, rebasing, and structured delivery workflows.",
    },
];

export const CREDENTIAL_RECOGNITION: CredentialRecognition[] = [
    {
        value: "#1 in Rwanda",
        name: "Private and Public GitHub Contributions",
        description:
            "Currently ranked first in Rwanda by Committers.top when public and private GitHub contributions are combined.",
        href: CREDENTIAL_PROFILE.rankingUrl,
    },
    {
        value: "Open source",
        name: "Public Software Portfolio",
        description:
            "A growing collection of public repositories covering software products, experiments, integrations, and development work.",
        href: CREDENTIAL_PROFILE.githubUrl,
    },
];

export const CREDENTIAL_SOCIAL_LINKS: CredentialSocialLink[] = [
    {
        href: CREDENTIAL_PROFILE.githubUrl,
        icon: "iconoir-github",
        label: "GitHub",
    },
    {
        href: CREDENTIAL_PROFILE.linkedinUrl,
        icon: "iconoir-linkedin",
        label: "LinkedIn",
    },
];