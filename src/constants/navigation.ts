export interface NavigationItem {
    href: string;
    label: string;
}

export interface SocialLink {
    href: string;
    icon: string;
    label: string;
}

export const MAIN_NAVIGATION_ITEMS: NavigationItem[] = [
    {
        href: "/",
        label: "Home",
    },
    {
        href: "/about",
        label: "About",
    },
    {
        href: "/works",
        label: "Works",
    },
    {
        href: "/contact",
        label: "Contact",
    },
];

export const SOCIAL_LINKS: SocialLink[] = [
    {
        href: "#",
        icon: "iconoir-dribbble",
        label: "Dribbble",
    },
    {
        href: "#",
        icon: "iconoir-twitter",
        label: "Twitter",
    },
    {
        href: "#",
        icon: "iconoir-instagram",
        label: "Instagram",
    },
];