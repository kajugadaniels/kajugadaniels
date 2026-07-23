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
    role: "Software Developer & Product Builder",
    location: "Kigali, Rwanda",
    summary:
        "I design and build reliable web, mobile, and backend products that solve practical problems for businesses and communities.",
    githubUrl: "https://github.com/kajugadaniels",
    linkedinUrl: "https://www.linkedin.com/in/kajuga-daniels",
    rankingUrl:
        "https://user-badge.committers.top/rwanda_private/kajugadaniels",
} as const;

export const HOME_MARQUEE_ITEMS = [
    "WEB APPLICATIONS",
    "MOBILE PRODUCTS",
    "BACKEND SYSTEMS",
    "AI-POWERED TOOLS",
] as const;

export const HOME_SERVICES: HomeService[] = [
    {
        icon: "iconoir-code",
        label: "Web development",
    },
    {
        icon: "iconoir-smartphone-device",
        label: "Mobile development",
    },
    {
        icon: "iconoir-database",
        label: "Backend systems",
    },
    {
        icon: "iconoir-brain",
        label: "AI integrations",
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