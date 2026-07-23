export interface HomeStatistic {
    label: string;
    secondaryLabel: string;
    value: string;
}

export interface HomeSocialLink {
    href: string;
    icon: string;
    label: string;
}

export interface HomeService {
    icon: string;
    label: string;
}

export const HOME_PROFILE = {
    name: "KAJUGA Daniels",
    role: "Software Engineer & Full-Stack Developer",
    location: "Kigali, Rwanda",
    summary:
        "I am a software engineer and full-stack developer based in Kigali, Rwanda, building reliable web applications, mobile products, backend systems, APIs, and software platforms.",
    githubUrl: "https://github.com/kajugadaniels",
    linkedinUrl: "https://www.linkedin.com/in/kajuga-daniels",
    rankingUrl:
        "https://user-badge.committers.top/rwanda_private/kajugadaniels",
} as const;

export const HOME_MARQUEE_ITEMS = [
    "SOFTWARE ENGINEERING",
    "FULL-STACK DEVELOPMENT",
    "BACKEND SYSTEMS",
    "MOBILE APPLICATIONS",
    "AI INTEGRATIONS",
] as const;

export const HOME_SERVICES: HomeService[] = [
    {
        icon: "iconoir-code",
        label: "Full-stack development",
    },
    {
        icon: "iconoir-smartphone-device",
        label: "Mobile application development",
    },
    {
        icon: "iconoir-database",
        label: "Backend systems and APIs",
    },
    {
        icon: "iconoir-brain",
        label: "AI-powered software integrations",
    },
];

export const HOME_SOCIAL_LINKS: HomeSocialLink[] = [
    {
        href: HOME_PROFILE.githubUrl,
        icon: "iconoir-github",
        label: "GitHub",
    },
    {
        href: HOME_PROFILE.linkedinUrl,
        icon: "iconoir-linkedin",
        label: "LinkedIn",
    },
];

export const HOME_STATISTICS: HomeStatistic[] = [
    {
        value: "#1",
        label: "RWANDA PRIVATE",
        secondaryLabel: "GITHUB RANKING",
    },
    {
        value: "145+",
        label: "PUBLIC",
        secondaryLabel: "REPOSITORIES",
    },
    {
        value: "40+",
        label: "GITHUB",
        secondaryLabel: "FOLLOWERS",
    },
];