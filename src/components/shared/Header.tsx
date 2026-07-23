"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

interface NavigationItem {
    href: string;
    label: string;
}

const navigationItems: NavigationItem[] = [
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

function isActiveRoute(pathname: string, href: string): boolean {
    if (href === "/") {
        return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
    const pathname = usePathname();

    return (
        <header className="header-area">
            <div className="container">
                <div className="gx-row d-flex align-items-center justify-content-between">
                    <Link href="/" className="logo">
                        <img src="/assets/images/logo.svg" alt="Logo" />
                    </Link>

                    <nav className="navbar" aria-label="Main navigation">
                        <ul className="menu">
                            {navigationItems.map((item) => (
                                <li
                                    className={
                                        isActiveRoute(pathname, item.href) ? "active" : undefined
                                    }
                                    key={item.href}
                                >
                                    <Link href={item.href}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <Link href="/contact" className="theme-btn">
                            Let&apos;s talk
                        </Link>
                    </nav>

                    <Link href="/contact" className="theme-btn">
                        Let&apos;s talk
                    </Link>

                    <div
                        className="show-menu"
                        aria-label="Open navigation menu"
                        role="button"
                        tabIndex={0}
                    >
                        <span />
                        <span />
                        <span />
                    </div>
                </div>
            </div>
        </header>
    );
}