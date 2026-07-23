import { MAIN_NAVIGATION_ITEMS } from "@/constants/navigation";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="footer-area">
            <div className="container">
                <div className="footer-content text-center">
                    <Link href="/" className="logo">
                        <img
                            src="/assets/images/logo.png"
                            alt="Logo"
                            width={100}
                            height={20}
                        />
                    </Link>

                    <nav aria-label="Footer navigation">
                        <ul className="footer-menu">
                            {MAIN_NAVIGATION_ITEMS.map((item) => (
                                <li key={item.href}>
                                    <a href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <p className="copyright">
                        &copy; All rights reserved by{" "}
                        <span>WordPress River</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}