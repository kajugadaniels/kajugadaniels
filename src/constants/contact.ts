export type ContactDetailType =
    | "location"
    | "profile";

export interface ContactDetail {
    href?: string;
    icon: string;
    label: string;
    lines: string[];
    type: ContactDetailType;
}

export interface ContactSocialLink {
    href: string;
    icon: string;
    label: string;
}

export const CONTACT_PROFILE = {
    name: "KAJUGA Daniels",
    headline: "Software Engineer & Full-Stack Developer",
    location: "Kigali City, Rwanda",
    githubUrl: "https://github.com/kajugadaniels",
    linkedinUrl: "https://www.linkedin.com/in/kajuga-daniels",
    availability:
        "Available for software engineering opportunities, technical collaborations, open-source work, and product development projects.",
} as const;

export const CONTACT_DETAILS: ContactDetail[] = [
    {
        href: CONTACT_PROFILE.linkedinUrl,
        icon: "iconoir-linkedin",
        label: "LINKEDIN",
        lines: [
            "KAJUGA Daniels",
            "Professional profile and direct messaging",
        ],
        type: "profile",
    },
    {
        href: CONTACT_PROFILE.githubUrl,
        icon: "iconoir-github",
        label: "GITHUB",
        lines: [
            "@kajugadaniels",
            "Projects, repositories, and technical work",
        ],
        type: "profile",
    },
    {
        icon: "iconoir-pin-alt",
        label: "LOCATION",
        lines: [
            "Kigali City",
            "Rwanda",
        ],
        type: "location",
    },
];

export const CONTACT_SOCIAL_LINKS: ContactSocialLink[] = [
    {
        href: CONTACT_PROFILE.githubUrl,
        icon: "iconoir-github",
        label: "GitHub",
    },
    {
        href: CONTACT_PROFILE.linkedinUrl,
        icon: "iconoir-linkedin",
        label: "LinkedIn",
    },
];