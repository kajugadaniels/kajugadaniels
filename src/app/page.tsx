import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Home",
};

export default function HomePage() {
    return (
        <main className="main-homepage">
            <section className="about-area">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6" data-aos="zoom-in">
                            <div className="about-me-box shadow-box">
                                <a
                                    className="overlay-link"
                                    href="/about"
                                    aria-label="Open about page"
                                />

                                <img
                                    src="/assets/images/bg1.png"
                                    alt=""
                                    className="bg-img"
                                />

                                <div className="img-box">
                                    <img
                                        src="/assets/images/me.png"
                                        alt="David Henderson"
                                    />
                                </div>

                                <div className="infos">
                                    <h4>A WEB DESIGNER</h4>

                                    <h1>David Henderson.</h1>

                                    <p>I am a Web Designer based in San Francisco.</p>

                                    <a
                                        href="/about"
                                        className="about-btn"
                                        aria-label="Learn more about David Henderson"
                                    >
                                        <img
                                            src="/assets/images/icon.svg"
                                            alt=""
                                        />
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="about-credentials-wrap">
                                <div data-aos="zoom-in">
                                    <div className="banner shadow-box">
                                        <div className="marquee">
                                            <div>
                                                <span>
                                                    LATEST WORK AND <b>FEATURED</b>{" "}
                                                    <img
                                                        src="/assets/images/star1.svg"
                                                        alt=""
                                                    />{" "}
                                                    LATEST WORK AND <b>FEATURED</b>{" "}
                                                    <img
                                                        src="/assets/images/star1.svg"
                                                        alt=""
                                                    />{" "}
                                                    LATEST WORK AND <b>FEATURED</b>{" "}
                                                    <img
                                                        src="/assets/images/star1.svg"
                                                        alt=""
                                                    />{" "}
                                                    LATEST WORK AND <b>FEATURED</b> LATEST WORK AND{" "}
                                                    <img
                                                        src="/assets/images/star1.svg"
                                                        alt=""
                                                    />{" "}
                                                    LATEST WORK AND <b>FEATURED</b> LATEST WORK AND{" "}
                                                    <img
                                                        src="/assets/images/star1.svg"
                                                        alt=""
                                                    />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="gx-row d-flex gap-24">
                                    <div data-aos="zoom-in">
                                        <div className="about-crenditials-box info-box shadow-box h-full">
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

                                    <div data-aos="zoom-in">
                                        <div className="about-project-box info-box shadow-box h-full">
                                            <a
                                                className="overlay-link"
                                                href="/works"
                                                aria-label="Open projects page"
                                            />

                                            <img
                                                src="/assets/images/bg1.png"
                                                alt=""
                                                className="bg-img"
                                            />

                                            <img
                                                src="/assets/images/my-works.png"
                                                alt="My works"
                                            />

                                            <div className="d-flex align-items-center justify-content-between">
                                                <div className="infos">
                                                    <h4>SHOWCASE</h4>
                                                    <h1>Projects</h1>
                                                </div>

                                                <a
                                                    href="/works"
                                                    className="about-btn"
                                                    aria-label="View projects"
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

                    <div className="row mt-24">
                        <div className="col-md-12">
                            <div className="blog-service-profile-wrap d-flex gap-24">
                                <div data-aos="zoom-in">
                                    <div className="about-blog-box info-box shadow-box h-full">
                                        <a
                                            href="/blog"
                                            className="overlay-link"
                                            aria-label="Open blog page"
                                        />

                                        <img
                                            src="/assets/images/bg1.png"
                                            alt=""
                                            className="bg-img"
                                        />

                                        <img
                                            src="/assets/images/gfonts.png"
                                            alt="GFonts"
                                        />

                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="infos">
                                                <h4>Blog</h4>
                                                <h1>GFonts</h1>
                                            </div>

                                            <a
                                                href="/blog"
                                                className="about-btn"
                                                aria-label="View blog"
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
                                    <div className="about-services-box info-box shadow-box h-full">
                                        <a
                                            href="/service"
                                            className="overlay-link"
                                            aria-label="Open services page"
                                        />

                                        <img
                                            src="/assets/images/bg1.png"
                                            alt=""
                                            className="bg-img"
                                        />

                                        <div className="icon-boxes">
                                            <i className="iconoir-camera" />
                                            <i className="iconoir-design-pencil" />
                                            <i className="iconoir-color-filter" />
                                            <i className="iconoir-dev-mode-phone" />
                                        </div>

                                        <div className="d-flex align-items-center justify-content-between">
                                            <div className="infos">
                                                <h4>specialization</h4>
                                                <h1>Services Offering</h1>
                                            </div>

                                            <a
                                                href="/service"
                                                className="about-btn"
                                                aria-label="View services"
                                            >
                                                <img
                                                    src="/assets/images/icon.svg"
                                                    alt=""
                                                />
                                            </a>
                                        </div>
                                    </div>
                                </div>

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
                            </div>
                        </div>
                    </div>

                    <div className="row mt-24">
                        <div className="col-md-6" data-aos="zoom-in">
                            <div className="about-client-box info-box shadow-box">
                                <img
                                    src="/assets/images/bg1.png"
                                    alt=""
                                    className="bg-img"
                                />

                                <div className="clients d-flex align-items-start gap-24 justify-content-center">
                                    <div className="client-item">
                                        <h1>07</h1>

                                        <p>
                                            Years
                                            <br />
                                            Experience
                                        </p>
                                    </div>

                                    <div className="client-item">
                                        <h1>+125</h1>

                                        <p>
                                            CLIENTS
                                            <br />
                                            WORLDWIDE
                                        </p>
                                    </div>

                                    <div className="client-item">
                                        <h1>+210</h1>

                                        <p>
                                            Total
                                            <br />
                                            Projects
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6" data-aos="zoom-in">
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
                                    aria-label="Contact me"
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
            </section>
        </main>
    );
}