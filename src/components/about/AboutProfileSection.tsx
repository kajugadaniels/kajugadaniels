import Image from "next/image";
import Link from "next/link";

import {
    ABOUT_PROFILE,
    ABOUT_SOCIAL_LINKS,
} from "@/constants/about";

export function AboutProfileSection() {
    return (
        <div className="row mt-24">
            <div className="col-md-12">
                <div className="d-flex profile-contact-credentials-wrap gap-24">
                    <div data-aos="zoom-in">
                        <div className="about-profile-box info-box shadow-box h-full">
                            <img
                                src="/assets/images/bg1.png"
                                alt=""
                                className="bg-img"
                                aria-hidden="true"
                            />

                            <div className="inner-profile-icons shadow-box">
                                {ABOUT_SOCIAL_LINKS.map((socialLink) => (
                                    <Link
                                        href={socialLink.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit ${ABOUT_PROFILE.name} on ${socialLink.label}`}
                                        key={socialLink.label}
                                    >
                                        <i
                                            className={socialLink.icon}
                                            aria-hidden="true"
                                        />
                                    </Link>
                                ))}
                            </div>

                            <div className="d-flex align-items-center justify-content-between">
                                <div className="infos">
                                    <h4>Professional network</h4>
                                    <h2 style={{ color: 'white', fontSize: '20px' }}>Profiles</h2>
                                </div>

                                <Link
                                    href={ABOUT_PROFILE.linkedinUrl}
                                    className="about-btn"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="View LinkedIn profile"
                                >
                                    <img
                                        src="/assets/images/icon.svg"
                                        alt=""
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div data-aos="zoom-in" className="flex-1">
                        <div className="about-contact-box info-box shadow-box">
                            <Link
                                className="overlay-link"
                                href="/contact"
                                aria-label={`Contact ${ABOUT_PROFILE.name}`}
                            />

                            <img
                                src="/assets/images/bg1.png"
                                alt=""
                                className="bg-img"
                                aria-hidden="true"
                            />

                            <img
                                src="/assets/images/icon2.png"
                                alt=""
                                className="star-icon"
                                aria-hidden="true"
                            />

                            <h1>
                                Let&apos;s build
                                <br />
                                something <span>valuable.</span>
                            </h1>

                            <Link
                                href="/contact"
                                className="about-btn"
                                aria-label="Start a conversation about a project"
                            >
                                <img
                                    src="/assets/images/icon.svg"
                                    alt=""
                                    aria-hidden="true"
                                />
                            </Link>
                        </div>
                    </div>

                    <div data-aos="zoom-in" className="h-full">
                        <div className="about-crenditials-box info-box shadow-box">
                            <Link
                                className="overlay-link"
                                href="/credentials"
                                aria-label="View professional credentials"
                            />

                            <img
                                src="/assets/images/bg1.png"
                                alt=""
                                className="bg-img"
                                aria-hidden="true"
                            />

                            <img
                                src="/assets/images/sign.png"
                                alt="Daniels KAJUGA signature"
                                width={200}
                                height={110}
                            />

                            <div className="d-flex align-items-center justify-content-between">
                                <div className="infos">
                                    <h4>Skills and background</h4>
                                    <h2 style={{ color: 'white', fontSize: '20px' }}>Credentials</h2>
                                </div>

                                <Link
                                    href="/credentials"
                                    className="about-btn"
                                    aria-label="View professional credentials"
                                >
                                    <img
                                        src="/assets/images/icon.svg"
                                        alt=""
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}