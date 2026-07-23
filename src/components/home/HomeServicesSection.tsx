import Image from "next/image";
import Link from "next/link";

import {
    HOME_PROFILE,
    HOME_SERVICES,
    HOME_SOCIAL_LINKS,
} from "@/constants/home";

export function HomeServicesSection() {
    return (
        <div className="row mt-24">
            <div className="col-md-12">
                <div className="blog-service-profile-wrap d-flex gap-24">
                    <div data-aos="zoom-in">
                        <div className="about-blog-box info-box shadow-box h-full">
                            <Link
                                href={HOME_PROFILE.githubUrl}
                                className="overlay-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View Daniels KAJUGA on GitHub"
                            />

                            <img
                                src="/assets/images/bg1.png"
                                alt=""
                                className="bg-img"
                                aria-hidden="true"
                            />

                            <img
                                src="/assets/images/github.png"
                                alt="GitHub software repositories"
                                width={126}
                                height={126}
                            />

                            <div className="d-flex align-items-center justify-content-between">
                                <div className="infos">
                                    <h4>Open-source profile</h4>
                                    <h1>GitHub Projects</h1>
                                </div>

                                <Link
                                    href={HOME_PROFILE.githubUrl}
                                    className="about-btn"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Open GitHub profile in a new tab"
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
                        <div className="about-services-box info-box shadow-box h-full">
                            <Link
                                href="/service"
                                className="overlay-link"
                                aria-label="View software development services"
                            />

                            <img
                                src="/assets/images/bg1.png"
                                alt=""
                                className="bg-img"
                                aria-hidden="true"
                            />

                            <div className="icon-boxes">
                                {HOME_SERVICES.map((service) => (
                                    <i
                                        className={service.icon}
                                        title={service.label}
                                        aria-hidden="true"
                                        key={service.label}
                                    />
                                ))}
                            </div>

                            <div className="d-flex align-items-center justify-content-between">
                                <div className="infos">
                                    <h4>Technical expertise</h4>
                                    <h1>Development Services</h1>
                                </div>

                                <Link
                                    href="/service"
                                    className="about-btn"
                                    aria-label="View development services"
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

                    <div data-aos="zoom-in">
                        <div className="about-profile-box info-box shadow-box h-full">
                            <img
                                src="/assets/images/bg1.png"
                                alt=""
                                className="bg-img"
                                aria-hidden="true"
                            />

                            <div className="inner-profile-icons shadow-box">
                                {HOME_SOCIAL_LINKS.map((socialLink) => (
                                    <Link
                                        href={socialLink.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit ${socialLink.label} profile`}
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
                                    <h1>Profiles</h1>
                                </div>

                                <Link
                                    href={HOME_PROFILE.linkedinUrl}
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
                </div>
            </div>
        </div>
    );
}