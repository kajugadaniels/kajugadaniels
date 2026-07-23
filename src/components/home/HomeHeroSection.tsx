import Image from "next/image";
import Link from "next/link";

import {
    HOME_MARQUEE_ITEMS,
    HOME_PROFILE,
} from "@/constants/home";

function HomeMarquee() {
    const repeatedItems = [
        ...HOME_MARQUEE_ITEMS,
        ...HOME_MARQUEE_ITEMS,
    ];

    return (
        <div data-aos="zoom-in">
            <div className="banner shadow-box">
                <div className="marquee">
                    <div>
                        <span>
                            {repeatedItems.map((item, index) => (
                                <span key={`${item}-${index}`}>
                                    {item}{" "}
                                    <b>
                                        {index % 2 === 0 ? "FEATURED WORK" : "PRODUCT BUILDING"}
                                    </b>{" "}
                                    <Image
                                        src="/assets/images/star1.svg"
                                        alt=""
                                        width={16}
                                        height={16}
                                        aria-hidden="true"
                                    />{" "}
                                </span>
                            ))}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function HomeHeroSection() {
    return (
        <div className="row">
            <div className="col-md-6" data-aos="zoom-in">
                <div className="about-me-box shadow-box">
                    <Link
                        className="overlay-link"
                        href="/about"
                        aria-label={`Learn more about ${HOME_PROFILE.name}`}
                    />

                    <Image
                        src="/assets/images/bg1.png"
                        alt=""
                        className="bg-img"
                        width={600}
                        height={600}
                        aria-hidden="true"
                    />

                    <div className="img-box">
                        <Image
                            src="/assets/images/me.png"
                            alt={`${HOME_PROFILE.name}, software developer based in Kigali`}
                            width={224}
                            height={224}
                            priority
                        />
                    </div>

                    <div className="infos">
                        <h4>{HOME_PROFILE.role}</h4>

                        <h1>{HOME_PROFILE.name}.</h1>

                        <p>
                            {HOME_PROFILE.summary}
                        </p>

                        <Link
                            href="/about"
                            className="about-btn"
                            aria-label={`Read ${HOME_PROFILE.name}'s professional profile`}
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

            <div className="col-md-6">
                <div className="about-credentials-wrap">
                    <HomeMarquee />

                    <div className="gx-row d-flex gap-24">
                        <div data-aos="zoom-in">
                            <div className="about-crenditials-box info-box shadow-box h-full">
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
                                        <h4>Experience and skills</h4>
                                        <h1>Credentials</h1>
                                    </div>

                                    <Link
                                        href="/credentials"
                                        className="about-btn"
                                        aria-label="View credentials"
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

                        <div data-aos="zoom-in">
                            <div className="about-project-box info-box shadow-box h-full">
                                <Link
                                    className="overlay-link"
                                    href="/works"
                                    aria-label="View selected software projects"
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
                                    src="/assets/images/my-works.png"
                                    alt="Selected software projects"
                                    width={224}
                                    height={126}
                                />

                                <div className="d-flex align-items-center justify-content-between">
                                    <div className="infos">
                                        <h4>Selected work</h4>
                                        <h1>Projects</h1>
                                    </div>

                                    <Link
                                        href="/works"
                                        className="about-btn"
                                        aria-label="Explore selected projects"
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
        </div>
    );
}