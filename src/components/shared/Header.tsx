"use client";

import { usePathname } from "next/navigation";

import { MAIN_NAVIGATION_ITEMS } from "@/constants/navigation";
import { isActiveNavigationRoute } from "@/utils/navigation";
import Link from "next/link";

export function Header() {
    const pathname = usePathname();

    return (
        <header className="header-area">
            <div className="container">
                <div className="gx-row d-flex align-items-center justify-content-between">
                    <Link href="/" className="logo">
                        <img
                            src="/assets/images/logo.png"
                            alt="Logo"
                            width={100}
                            height={20}
                        />
                    </Link>

                    <nav className="navbar" aria-label="Main navigation">
                        <ul className="menu">
                            {MAIN_NAVIGATION_ITEMS.map((item) => {
                                const isActive = isActiveNavigationRoute(
                                    pathname,
                                    item.href,
                                );

                                return (
                                    <li
                                        className={isActive ? "active" : undefined}
                                        key={item.href}
                                    >
                                        <a
                                            href={item.href}
                                            aria-current={isActive ? "page" : undefined}
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>

                        <a href="/contact" className="theme-btn">
                            Let&apos;s talk
                        </a>
                    </nav>

                    <a href="/contact" className="theme-btn">
                        Let&apos;s talk
                    </a>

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