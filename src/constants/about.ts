export interface AboutTimelineItem {
    description?: string;
    href?: string;
    organization: string;
    period: string;
    title: string;
}

export interface AboutSocialLink {
    href: string;
    icon: string;
    label: string;
}

export const ABOUT_PROFILE = {
    name: "KAJUGA Daniels",
    location: "Kigali, Rwanda",
    headline: "Software Engineer & Full-Stack Developer",
    summary:
        "I am a software engineer and full-stack developer based in Kigali, Rwanda. I build reliable web applications, mobile products, backend services, APIs, and software platforms focused on solving practical business and community challenges.",
    extendedSummary:
        "My work combines frontend development, backend engineering, database design, system integration, and product thinking. I care about clear communication, maintainable code, dependable systems, and building technology that delivers meaningful results.",
    githubUrl: "https://github.com/kajugadaniels",
    linkedinUrl: "https://www.linkedin.com/in/kajuga-daniels",
    linkedinExperienceUrl:
        "https://www.linkedin.com/in/kajuga-daniels/details/experience",
    linkedinEducationUrl:
        "https://www.linkedin.com/in/kajuga-daniels/details/education",
} as const;

export const ABOUT_EXPERIENCE: AboutTimelineItem[] = [
    {
        period: "Current",
        title: "Software Engineer & Full-Stack Developer",
        organization: "NEXCODE Africa",
        description:
            "Contributing to the development of modern software platforms, web applications, mobile products, backend systems, and technology solutions for organisations across different industries.",
        href: ABOUT_PROFILE.linkedinExperienceUrl,
    },
];

export const ABOUT_EDUCATION: AboutTimelineItem[] = [
    {
        period: "Verified profile",
        title: "Education & Technical Development",
        organization: "View complete education history on LinkedIn",
        description:
            "My complete education history, institutions, qualifications, and dates are available in the education section of my LinkedIn profile.",
        href: ABOUT_PROFILE.linkedinEducationUrl,
    },
];

export const ABOUT_SOCIAL_LINKS: AboutSocialLink[] = [
    {
        href: ABOUT_PROFILE.githubUrl,
        icon: "iconoir-github",
        label: "GitHub",
    },
    {
        href: ABOUT_PROFILE.linkedinUrl,
        icon: "iconoir-linkedin",
        label: "LinkedIn",
    },
];