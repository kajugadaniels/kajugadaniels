export type ContactDetailType =
    | "gmail"
    | "phonenumber"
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
    name: "Daniels KAJUGA",
    headline: "Software Engineer & Full-Stack Developer",
    gmail: "kajugadaniels@gmail.com",
    githubUrl: "https://github.com/kajugadaniels",
    linkedinUrl: "https://www.linkedin.com/in/kajuga-daniels",
    availability:
        "Available for software engineering opportunities, technical collaborations, open-source work, and product development projects.",
} as const;

export const CONTACT_DETAILS: ContactDetail[] = [
    {
        icon: "iconoir-message",
        label: "GMAIL",
        lines: [
            "kajugadanels@gmail.com",
        ],
        type: "gmail",
    },
    {
        icon: "iconoir-phone",
        label: "Phone Number",
        lines: [
            "+250 781 862 349",
        ],
        type: "phonenumber",
    },
    // {
    //     href: CONTACT_PROFILE.linkedinUrl,
    //     icon: "iconoir-linkedin",
    //     label: "LINKEDIN",
    //     lines: [
    //         "KAJUGA Daniels"
    //     ],
    //     type: "profile",
    // },
    // {
    //     href: CONTACT_PROFILE.githubUrl,
    //     icon: "iconoir-github",
    //     label: "GITHUB",
    //     lines: [
    //         "@kajugadaniels"
    //     ],
    //     type: "profile",
    // },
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