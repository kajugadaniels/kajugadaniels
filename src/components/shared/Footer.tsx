import Link from "next/link";

const footerNavigationItems = [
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

export function Footer() {
    return (
        <footer className="footer-area">
            <div className="container">
                <div className="footer-content text-center">
                    <Link href="/" className="logo">
                        <img src="/assets/images/logo.svg" alt="Logo" />
                    </Link>

                    <ul className="footer-menu">
                        {footerNavigationItems.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <p className="copyright">
                        &copy; All rights reserved by <span>WordPress River</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}