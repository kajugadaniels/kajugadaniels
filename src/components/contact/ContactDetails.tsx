import Link from "next/link";

import {
    CONTACT_DETAILS,
    CONTACT_PROFILE,
    CONTACT_SOCIAL_LINKS,
} from "@/constants/contact";

export function ContactDetails() {
    return (
        <div className="contact-infos">
            <h2 data-aos="fade-up" style={{ color: 'white', fontSize: '16px', marginBottom: '20px' }}>
                Contact Information
            </h2>

            <ul className="contact-details">
                {CONTACT_DETAILS.map((detail) => (
                    <li
                        className="d-flex align-items-center"
                        data-aos="zoom-in"
                        key={detail.label}
                    >
                        <div className="icon-box shadow-box">
                            <i
                                className={detail.icon}
                                aria-hidden="true"
                            />
                        </div>

                        <div className="right">
                            <span>{detail.label}</span>

                            {detail.type === "profile" && detail.href ? (
                                <>
                                    <h3 style={{ color: 'white', fontSize: '14px' }}>
                                        <Link
                                            href={detail.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: 'white', fontSize: '14px', marginBottom: '0' }}
                                        >
                                            {detail.lines[0]}
                                        </Link>
                                    </h3>

                                    {detail.lines.slice(1).map((line) => (
                                        <p key={line}>{line}</p>
                                    ))}
                                </>
                            ) : (
                                <h3>
                                    {detail.lines.map((line, index) => (
                                        <span key={line}>
                                            {line}

                                            {index < detail.lines.length - 1 && (
                                                <br />
                                            )}
                                        </span>
                                    ))}
                                </h3>
                            )}
                        </div>
                    </li>
                ))}
            </ul>

            <h2 data-aos="fade-up" style={{ color: 'white', fontSize: '16px', marginBottom: '20px' }}>
                Professional Profiles
            </h2>

            <ul
                className="social-links d-flex align-center"
                data-aos="zoom-in"
            >
                {CONTACT_SOCIAL_LINKS.map((socialLink) => (
                    <li key={socialLink.label}>
                        <Link
                            className="shadow-box"
                            href={socialLink.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit ${CONTACT_PROFILE.name} on ${socialLink.label}`}
                        >
                            <i
                                className={socialLink.icon}
                                aria-hidden="true"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}