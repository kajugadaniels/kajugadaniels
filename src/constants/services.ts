export interface SoftwareService {
    description: string;
    icon: string;
    id: string;
    title: string;
}

export interface ServiceSocialLink {
    href: string;
    icon: string;
    label: string;
}

export const SERVICE_PROFILE = {
    name: "KAJUGA Daniels",
    headline: "Software Engineer & Full-Stack Developer",
    location: "Kigali, Rwanda",
    summary:
        "I provide end-to-end software engineering services for organisations, startups, and product teams that need dependable digital products and scalable technical solutions.",
    githubUrl: "https://github.com/kajugadaniels",
    linkedinUrl: "https://www.linkedin.com/in/kajuga-daniels",
} as const;

export const SOFTWARE_SERVICES: SoftwareService[] = [
    {
        id: "full-stack-development",
        icon: "iconoir-code",
        title: "Full-Stack Development",
        description:
            "Building complete web applications with responsive interfaces, secure server-side functionality, reliable data flows, and maintainable application architecture.",
    },
    {
        id: "backend-api-development",
        icon: "iconoir-server",
        title: "Backend Systems & APIs",
        description:
            "Designing modular backend services, REST APIs, authentication systems, database integrations, business workflows, and scalable server-side applications.",
    },
    {
        id: "mobile-development",
        icon: "iconoir-smartphone-device",
        title: "Mobile Application Development",
        description:
            "Developing cross-platform mobile applications with clear user experiences, API integrations, secure data handling, and dependable platform functionality.",
    },
    {
        id: "ai-integration",
        icon: "iconoir-brain",
        title: "AI Integration & Automation",
        description:
            "Integrating artificial intelligence into software products through intelligent workflows, content analysis, automation, data processing, and practical AI-powered features.",
    },
];

export const SERVICE_SOCIAL_LINKS: ServiceSocialLink[] = [
    {
        href: SERVICE_PROFILE.githubUrl,
        icon: "iconoir-github",
        label: "GitHub",
    },
    {
        href: SERVICE_PROFILE.linkedinUrl,
        icon: "iconoir-linkedin",
        label: "LinkedIn",
    },
];