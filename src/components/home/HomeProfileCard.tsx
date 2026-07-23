import {
    HOME_ASSETS,
    HOME_SOCIAL_LINKS,
} from "@/constants/home";

export function HomeProfileCard() {
    return (
        <div className="about-profile-box info-box shadow-box h-full">
            <img
                src={HOME_ASSETS.background}
                alt=""
                className="bg-img"
            />

            <div className="inner-profile-icons shadow-box">
                {HOME_SOCIAL_LINKS.map((socialLink) => (
                    <a
                        href={socialLink.href}
                        aria-label={socialLink.label}
                        key={socialLink.label}
                    >
                        <i className={socialLink.icon} />
                    </a>
                ))}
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
                        src={HOME_ASSETS.buttonIcon}
                        alt=""
                    />
                </a>
            </div>
        </div>
    );
}