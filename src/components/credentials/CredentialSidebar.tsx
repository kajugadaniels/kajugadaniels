import Image from "next/image";
import Link from "next/link";

import {
    CREDENTIAL_PROFILE,
    CREDENTIAL_SOCIAL_LINKS,
} from "@/constants/credentials";

export function CredentialSidebar() {
    return (
        <aside
            className="credential-sidebar-wrap"
            data-aos="zoom-in"
            aria-label="Professional profile"
        >
            <div className="credential-sidebar text-center">
                <div className="shadow-box">
                    <Image
                        src="/assets/images/bg1.png"
                        alt=""
                        className="bg-img"
                        width={500}
                        height={600}
                        aria-hidden="true"
                    />

                    <div className="img-box">
                        <Image
                            src="/assets/images/me.png"
                            alt={`${CREDENTIAL_PROFILE.name}, software engineer in Kigali`}
                            width={224}
                            height={224}
                            priority
                        />
                    </div>

                    <h2>{CREDENTIAL_PROFILE.name}</h2>

                    <p>{CREDENTIAL_PROFILE.username}</p>

                    <p className="visually-hidden">
                        {CREDENTIAL_PROFILE.headline}, {CREDENTIAL_PROFILE.location}
                    </p>

                    <ul className="social-links d-flex justify-content-center">
                        {CREDENTIAL_SOCIAL_LINKS.map((socialLink) => (
                            <li key={socialLink.label}>
                                <Link
                                    href={socialLink.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit ${CREDENTIAL_PROFILE.name} on ${socialLink.label}`}
                                >
                                    <i
                                        className={socialLink.icon}
                                        aria-hidden="true"
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <Link href="/contact" className="theme-btn">
                        Contact Me
                    </Link>
                </div>
            </div>
        </aside>
    );
}