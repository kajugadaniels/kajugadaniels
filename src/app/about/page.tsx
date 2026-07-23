import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About",
    description:
        "Learn more about David Henderson, his experience, education, profiles, and credentials.",
};

export default function AboutPage() {
    return (
        <main className="main-aboutpage">
            <section className="about-area">
                <div className="container">
                    <div className="d-flex about-me-wrap align-items-start gap-24">
                        <div data-aos="zoom-in">
                            <div className="about-image-box shadow-box">
                                <img
                                    src="/assets/images/bg1.png"
                                    alt=""
                                    className="bg-img"
                                />

                                <div className="image-inner">
                                    <img
                                        src="/assets/images/me2.png"
                                        alt="David Henderson"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="about-details" data-aos="zoom-in">
                            <h1 className="section-heading" data-aos="fade-up">
                                <img
                                    src="/assets/images/star-2.png"
                                    alt=""
                                />

                                <span>Self-summary</span>

                                <img
                                    src="/assets/images/star-2.png"
                                    alt=""
                                />
                            </h1>

                            <div className="about-details-inner shadow-box">
                                <img
                                    src="/assets/images/icon2.png"
                                    alt=""
                                />

                                <h1>David Henderson</h1>

                                <p>
                                    I am a San Francisco-based product designer with a focus on
                                    web design, illustration, and visual development. I have a
                                    diverse range of experience, having worked across various
                                    fields and industries.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-24">
                        <div className="col-md-6" data-aos="zoom-in">
                            <div className="about-edc-exp about-experience shadow-box">
                                <img
                                    src="/assets/images/bg1.png"
                                    alt=""
                                    className="bg-img"
                                />

                                <h3>EXPERIENCE</h3>

                                <ul>
                                    <li>
                                        <p className="date">2007 - 2017</p>

                                        <h2>Framer Designer &amp; Developer</h2>

                                        <p className="type">Bluebase Designs</p>
                                    </li>

                                    <li>
                                        <p className="date">2017 - 2023</p>

                                        <h2>Front-End Developer</h2>

                                        <p className="type">Larsen &amp; Toubro</p>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-md-6" data-aos="zoom-in">
                            <div className="about-edc-exp about-education shadow-box">
                                <img
                                    src="/assets/images/bg1.png"
                                    alt=""
                                    className="bg-img"
                                />

                                <h3>EDUCATION</h3>

                                <ul>
                                    <li>
                                        <p className="date">2004 - 2007</p>

                                        <h2>Bachelor Degree in Psychology</h2>

                                        <p className="type">University of California</p>
                                    </li>

                                    <li>
                                        <p className="date">2007 - 2009</p>

                                        <h2>Master Degree in Designing</h2>

                                        <p className="type">University of Texas</p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-24">
                        <div className="col-md-12">
                            <div className="d-flex profile-contact-credentials-wrap gap-24">
                                <div data-aos="zoom-in">
                                    <div className="about-profile-box info-box shadow-box h-full">
                                        <img
                                            src="/assets/images/bg1.png"
                                            alt=""
                                            className="bg-img"
                                        />

                                        <div className="inner-profile-icons shadow-box">
                                            <a href="#" aria-label="Dribbble profile">
                                                <i className="iconoir-dribbble" />
                                            </a>

                                            <a href="#" aria-label="Twitter profile">
                                                <i className="iconoir-twitter" />
                                            </a>
                                        </div>

                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="infos">
                                                <h4>Stay with me</h4>
                                                <h1>Profiles</h1>
                                            </div>

                                            <a
                                                href="/contact"
                                                className="about-btn"
                                                aria-label="Open contact page"
                                            >
                                                <img
                                                    src="/assets/images/icon.svg"
                                                    alt=""
                                                />
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div data-aos="zoom-in" className="flex-1">
                                    <div className="about-contact-box info-box shadow-box">
                                        <a
                                            className="overlay-link"
                                            href="/contact"
                                            aria-label="Open contact page"
                                        />

                                        <img
                                            src="/assets/images/bg1.png"
                                            alt=""
                                            className="bg-img"
                                        />

                                        <img
                                            src="/assets/images/icon2.png"
                                            alt=""
                                            className="star-icon"
                                        />

                                        <h1>
                                            Let&apos;s
                                            <br />
                                            work <span>together.</span>
                                        </h1>

                                        <a
                                            href="/contact"
                                            className="about-btn"
                                            aria-label="Contact David Henderson"
                                        >
                                            <img
                                                src="/assets/images/icon.svg"
                                                alt=""
                                            />
                                        </a>
                                    </div>
                                </div>

                                <div data-aos="zoom-in" className="h-full">
                                    <div className="about-crenditials-box info-box shadow-box">
                                        <a
                                            className="overlay-link"
                                            href="/credentials"
                                            aria-label="Open credentials page"
                                        />

                                        <img
                                            src="/assets/images/bg1.png"
                                            alt=""
                                            className="bg-img"
                                        />

                                        <img
                                            src="/assets/images/sign.png"
                                            alt="Signature"
                                        />

                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="infos">
                                                <h4>more about me</h4>
                                                <h1>Credentials</h1>
                                            </div>

                                            <a
                                                href="/credentials"
                                                className="about-btn"
                                                aria-label="View credentials"
                                            >
                                                <img
                                                    src="/assets/images/icon.svg"
                                                    alt=""
                                                />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}