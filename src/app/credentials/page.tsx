import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Credentials",
    description:
        "Explore David Henderson's professional experience, education, skills, and awards.",
};

interface ExperienceItem {
    company: string;
    description: string;
    period: string;
    title: string;
}

interface SkillItem {
    description: string;
    name: string;
    value: string;
}

const experiences: ExperienceItem[] = [
    {
        company: "Bluebase Designs",
        description:
            "Sit amet luctussd fav venenatis, lectus magna fringilla inis urna, porttitor rhoncus dolor purus non enim praesent in elementum sahas facilisis leo, vel fringilla est ullamcorper eget nulla facilisi etisam dignissim diam quis enim lobortis viverra orci sagittis eu volutpat odio facilisis mauris sit.",
        period: "2007 - 2017",
        title: "Framer Designer & Developer",
    },
    {
        company: "Larsen & Toubro",
        description:
            "Sit amet luctussd fav venenatis, lectus magna fringilla inis urna, porttitor rhoncus dolor purus non enim praesent in elementum sahas facilisis leo, vel fringilla est ullamcorper eget nulla facilisi etisam dignissim diam quis enim lobortis viverra orci sagittis eu volutpat odio facilisis mauris sit.",
        period: "2017 - 2023",
        title: "Front-End Developer",
    },
];

const education: ExperienceItem[] = [
    {
        company: "University of California",
        description:
            "Sit amet luctussd fav venenatis, lectus magna fringilla inis urna, porttitor rhoncus dolor purus non enim praesent in elementum sahas facilisis leo, vel fringilla est ullamcorper eget nulla facilisi etisam dignissim diam quis enim lobortis viverra orci sagittis eu volutpat odio facilisis mauris sit.",
        period: "2004 - 2007",
        title: "Bachelor Degree in Psychology",
    },
    {
        company: "University of Texas",
        description:
            "Sit amet luctussd fav venenatis, lectus magna fringilla inis urna, porttitor rhoncus dolor purus non enim praesent in elementum sahas facilisis leo, vel fringilla est ullamcorper eget nulla facilisi etisam dignissim diam quis enim lobortis viverra orci sagittis eu volutpat odio facilisis mauris sit.",
        period: "2007 - 2009",
        title: "Master Degree in Designing",
    },
];

const skills: SkillItem[] = [
    {
        description: "Non enim praesent",
        name: "JavaScript",
        value: "85%",
    },
    {
        description: "Non enim praesent",
        name: "Python",
        value: "78%",
    },
    {
        description: "Non enim praesent",
        name: "Figma",
        value: "92%",
    },
    {
        description: "Non enim praesent",
        name: "WordPress",
        value: "90%",
    },
    {
        description: "Non enim praesent",
        name: "React",
        value: "81%",
    },
    {
        description: "Non enim praesent",
        name: "Adobe XD",
        value: "87%",
    },
];

const awards: SkillItem[] = [
    {
        description: "Non enim praesent",
        name: "Bluebase",
        value: "14 May 2020",
    },
    {
        description: "Non enim praesent",
        name: "Demble",
        value: "26 June 2018",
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
    {
        href: "#",
        icon: "iconoir-facebook-tag",
        label: "Facebook",
    },
];

interface CredentialTimelineProps {
    className: string;
    items: ExperienceItem[];
    title: string;
}

function CredentialTimeline({
    className,
    items,
    title,
}: CredentialTimelineProps) {
    return (
        <div className={`credential-edc-exp ${className}`}>
            <h2 data-aos="fade-up">{title}</h2>

            {items.map((item) => (
                <div
                    className="credential-edc-exp-item"
                    data-aos="zoom-in"
                    key={`${item.period}-${item.title}`}
                >
                    <h4>{item.period}</h4>
                    <h3>{item.title}</h3>
                    <h5>{item.company}</h5>
                    <p>{item.description}</p>
                </div>
            ))}
        </div>
    );
}

interface SkillGridProps {
    className?: string;
    items: SkillItem[];
    title: string;
}

function SkillGrid({ className = "", items, title }: SkillGridProps) {
    return (
        <div className={`skills-wrap ${className}`.trim()}>
            <h2 data-aos="fade-up">{title}</h2>

            <div className="d-grid skill-items gap-24 flex-wrap">
                {items.map((item) => (
                    <div
                        className="skill-item"
                        data-aos="zoom-in"
                        key={`${item.name}-${item.value}`}
                    >
                        <span className="percent">{item.value}</span>
                        <h3 className="name">{item.name}</h3>
                        <p>{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function CredentialsPage() {
    return (
        <main className="main-aboutpage">
            <section className="credential-area">
                <div className="container">
                    <div className="gx-row d-flex">
                        <aside
                            className="credential-sidebar-wrap"
                            data-aos="zoom-in"
                        >
                            <div className="credential-sidebar text-center">
                                <div className="shadow-box">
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

                                    <h2>David Henderson</h2>
                                    <p>@davidhenderson</p>

                                    <ul className="social-links d-flex justify-content-center">
                                        {socialLinks.map((socialLink) => (
                                            <li key={socialLink.label}>
                                                <a
                                                    href={socialLink.href}
                                                    aria-label={socialLink.label}
                                                >
                                                    <i className={socialLink.icon} />
                                                </a>
                                            </li>
                                        ))}
                                    </ul>

                                    <a href="/contact" className="theme-btn">
                                        Contact Me
                                    </a>
                                </div>
                            </div>
                        </aside>

                        <div className="credential-content flex-1">
                            <div
                                className="credential-about"
                                data-aos="zoom-in"
                            >
                                <h2>About Me</h2>

                                <p>
                                    Sit amet luctussd fav venenatis, lectus magna fringilla inis
                                    urna, porttitor rhoncus dolor purus non enim praesent in
                                    elementum sahas facilisis leo, vel fringilla est ullamcorper
                                    eget nulla facilisi etisam dignissim diam quis enim lobortis
                                    viverra orci sagittis eu volutpat odio facilisis mauris sit.
                                </p>

                                <p>
                                    Scelerisque fermentum duisi faucibus in ornare quam sisd sit
                                    amet luctussd fav venenatis, lectus magna fringilla zac urna,
                                    porttitor rhoncus dolor purus non enim praesent cuz elementum
                                    sahas facilisis leot.
                                </p>
                            </div>

                            <CredentialTimeline
                                className="credential-experience"
                                items={experiences}
                                title="Experience"
                            />

                            <CredentialTimeline
                                className="credential-education"
                                items={education}
                                title="Education"
                            />

                            <SkillGrid
                                items={skills}
                                title="Skills"
                            />

                            <SkillGrid
                                className="awards-wrap"
                                items={awards}
                                title="Awards"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}