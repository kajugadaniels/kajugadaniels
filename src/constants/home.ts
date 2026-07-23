export interface HomeActionCardItem {
    ariaLabel: string;
    heading: string;
    href: string;
    image?: string;
    imageAlt?: string;
    label: string;
    type: "blog" | "credentials" | "projects" | "services";
}

export interface HomeStatItem {
    labelFirstLine: string;
    labelSecondLine: string;
    value: string;
}

export interface HomeSocialLink {
    href: string;
    icon: string;
    label: string;
}

export const HOME_ASSETS = {
    background: "/assets/images/bg1.png",
    buttonIcon: "/assets/images/icon.svg",
    contactIcon: "/assets/images/icon2.png",
    featuredStar: "/assets/images/star1.svg",
    profileImage: "/assets/images/me.png",
} as const;

export const HOME_ACTION_CARDS: HomeActionCardItem[] = [
    {
        ariaLabel: "Open credentials page",
        heading: "Credentials",
        href: "/credentials",
        image: "/assets/images/sign.png",
        imageAlt: "Signature",
        label: "more about me",
        type: "credentials",
    },
    {
        ariaLabel: "Open projects page",
        heading: "Projects",
        href: "/works",
        image: "/assets/images/my-works.png",
        imageAlt: "My works",
        label: "SHOWCASE",
        type: "projects",
    },
    {
        ariaLabel: "Open blog page",
        heading: "GFonts",
        href: "/blog",
        image: "/assets/images/gfonts.png",
        imageAlt: "GFonts",
        label: "Blog",
        type: "blog",
    },
    {
        ariaLabel: "Open services page",
        heading: "Services Offering",
        href: "/service",
        label: "specialization",
        type: "services",
    },
];

export const HOME_STATS: HomeStatItem[] = [
    {
        labelFirstLine: "Years",
        labelSecondLine: "Experience",
        value: "07",
    },
    {
        labelFirstLine: "CLIENTS",
        labelSecondLine: "WORLDWIDE",
        value: "+125",
    },
    {
        labelFirstLine: "Total",
        labelSecondLine: "Projects",
        value: "+210",
    },
];

export const HOME_SOCIAL_LINKS: HomeSocialLink[] = [
    {
        href: "#",
        icon: "iconoir-dribbble",
        label: "Dribbble profile",
    },
    {
        href: "#",
        icon: "iconoir-twitter",
        label: "Twitter profile",
    },
];