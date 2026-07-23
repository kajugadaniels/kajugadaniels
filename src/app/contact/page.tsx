import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Contact David Henderson for web design, product design, and development projects.",
};

const contactDetails = [
    {
        icon: "iconoir-mail",
        label: "MAIL US",
        lines: ["info@bluebase.com", "info@bluebase2.com"],
        type: "email",
    },
    {
        icon: "iconoir-phone",
        label: "CONTACT US",
        lines: ["+1 504-899-8221", "+1 504-749-5456"],
        type: "phone",
    },
    {
        icon: "iconoir-pin-alt",
        label: "LOCATION",
        lines: ["22 Baker Street, Texas", "United States", "W1U 3BW"],
        type: "address",
    },
];

const socialLinks = [
    {
        href: "#",
        icon: "iconoir-dribbble",
        label: "Dribbble",
    },
    {
        href: "#",
        icon: "iconoir-twitter",
        label: "Twitter",
    },
    {
        href: "#",
        icon: "iconoir-instagram",
        label: "Instagram",
    },
];

export default function ContactPage() {
    return (
        <main className="main-aboutpage">
            <section className="contact-area">
                <div className="container">
                    <div className="gx-row d-flex justify-content-between gap-24">
                        <div className="contact-infos">
                            <h3 data-aos="fade-up">Contact Info</h3>

                            <ul className="contact-details">
                                {contactDetails.map((detail) => (
                                    <li
                                        className="d-flex align-items-center"
                                        data-aos="zoom-in"
                                        key={detail.label}
                                    >
                                        <div className="icon-box shadow-box">
                                            <i className={detail.icon} />
                                        </div>

                                        <div className="right">
                                            <span>{detail.label}</span>

                                            {detail.type === "email" &&
                                                detail.lines.map((line) => (
                                                    <h4 key={line}>
                                                        <a href={`mailto:${line}`}>{line}</a>
                                                    </h4>
                                                ))}

                                            {detail.type === "phone" &&
                                                detail.lines.map((line) => (
                                                    <h4 key={line}>
                                                        <a href={`tel:${line.replace(/\s/g, "")}`}>
                                                            {line}
                                                        </a>
                                                    </h4>
                                                ))}

                                            {detail.type === "address" && (
                                                <h4>
                                                    {detail.lines.map((line, index) => (
                                                        <span key={line}>
                                                            {line}

                                                            {index < detail.lines.length - 1 && <br />}
                                                        </span>
                                                    ))}
                                                </h4>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <h3 data-aos="fade-up">Social Info</h3>

                            <ul
                                className="social-links d-flex align-center"
                                data-aos="zoom-in"
                            >
                                {socialLinks.map((socialLink) => (
                                    <li key={socialLink.label}>
                                        <a
                                            className="shadow-box"
                                            href={socialLink.href}
                                            aria-label={socialLink.label}
                                        >
                                            <i className={socialLink.icon} />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div data-aos="zoom-in" className="contact-form">
                            <div className="shadow-box">
                                <img
                                    src="/assets/images/bg1.png"
                                    alt=""
                                    className="bg-img"
                                />

                                <img
                                    src="/assets/images/icon3.png"
                                    alt=""
                                />

                                <h1>
                                    Let&apos;s work <span>together.</span>
                                </h1>

                                <form method="POST" action="/api/contact">
                                    <div
                                        className="alert alert-success messenger-box-contact__msg"
                                        style={{ display: "none" }}
                                        role="alert"
                                    >
                                        Your message was sent successfully.
                                    </div>

                                    <div className="input-group">
                                        <input
                                            type="text"
                                            name="fullName"
                                            id="full-name"
                                            placeholder="Name *"
                                            autoComplete="name"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            placeholder="Email *"
                                            autoComplete="email"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <input
                                            type="text"
                                            name="subject"
                                            id="subject"
                                            placeholder="Your Subject *"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <textarea
                                            name="message"
                                            id="message"
                                            placeholder="Your Message *"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <button
                                            className="theme-btn submit-btn"
                                            name="submit"
                                            type="submit"
                                        >
                                            Send Message
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}