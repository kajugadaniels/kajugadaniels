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
                            <Image
                                src="/assets/images/bg1.png"
                                alt=""
                                className="bg-img"
                                width={500}
                                height={500}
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
                                    <h2>Profiles</h2>
                                </div>

                                <Link
                                    href={ABOUT_PROFILE.linkedinUrl}
                                    className="about-btn"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="View LinkedIn profile"
                                >
                                    <Image
                                        src="/assets/images/icon.svg"
                                        alt=""
                                        width={46}
                                        height={42}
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

                            <Image
                                src="/assets/images/bg1.png"
                                alt=""
                                className="bg-img"
                                width={700}
                                height={500}
                                aria-hidden="true"
                            />

                            <Image
                                src="/assets/images/icon2.png"
                                alt=""
                                className="star-icon"
                                width={43}
                                height={42}
                                aria-hidden="true"
                            />

                            <h2>
                                Let&apos;s build
                                <br />
                                dependable <span>software.</span>
                            </h2>

                            <Link
                                href="/contact"
                                className="about-btn"
                                aria-label="Start a software project conversation"
                            >
                                <Image
                                    src="/assets/images/icon.svg"
                                    alt=""
                                    width={46}
                                    height={42}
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

                            <Image
                                src="/assets/images/bg1.png"
                                alt=""
                                className="bg-img"
                                width={500}
                                height={500}
                                aria-hidden="true"
                            />

                            <Image
                                src="/assets/images/sign.png"
                                alt="KAJUGA Daniels signature"
                                width={224}
                                height={126}
                            />

                            <div className="d-flex align-items-center justify-content-between">
                                <div className="infos">
                                    <h4>Skills and background</h4>
                                    <h2>Credentials</h2>
                                </div>

                                <Link
                                    href="/credentials"
                                    className="about-btn"
                                    aria-label="View professional credentials"
                                >
                                    <Image
                                        src="/assets/images/icon.svg"
                                        alt=""
                                        width={46}
                                        height={42}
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