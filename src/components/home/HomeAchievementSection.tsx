import Image from "next/image";
import Link from "next/link";

import {
    HOME_PROFILE,
    HOME_STATISTICS,
} from "@/constants/home";

export function HomeAchievementSection() {
    return (
        <div className="row mt-24">
            <div className="col-md-6" data-aos="zoom-in">
                <div className="about-client-box info-box shadow-box">
                    <img
                        src="/assets/images/bg1.png"
                        alt=""
                        className="bg-img"
                        aria-hidden="true"
                    />

                    <div className="clients d-flex align-items-start gap-24 justify-content-center">
                        {HOME_STATISTICS.map((statistic, index) => {
                            const content = (
                                <>
                                    <h1>{statistic.value}</h1>

                                    <p>
                                        {statistic.label}
                                        <br />
                                        {statistic.secondaryLabel}
                                    </p>
                                </>
                            );

                            if (index === 0) {
                                return (
                                    <Link
                                        className="client-item"
                                        href={HOME_PROFILE.rankingUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`View ${HOME_PROFILE.name}'s GitHub ranking`}
                                        key={`${statistic.value}-${statistic.label}`}
                                    >
                                        {content}
                                    </Link>
                                );
                            }

                            return (
                                <div
                                    className="client-item"
                                    key={`${statistic.value}-${statistic.label}`}
                                >
                                    {content}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="col-md-6" data-aos="zoom-in">
                <div className="about-contact-box info-box shadow-box">
                    <Link
                        className="overlay-link"
                        href="/contact"
                        aria-label={`Contact ${HOME_PROFILE.name}`}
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
        </div>
    );
}