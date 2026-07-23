import type { HomeActionCardItem } from "@/constants/home";
import { HOME_ASSETS } from "@/constants/home";

interface HomeActionCardProps {
    item: HomeActionCardItem;
}

const cardClassNames: Record<HomeActionCardItem["type"], string> = {
    blog: "about-blog-box",
    credentials: "about-crenditials-box",
    projects: "about-project-box",
    services: "about-services-box",
};

export function HomeActionCard({ item }: HomeActionCardProps) {
    return (
        <div
            className={`${cardClassNames[item.type]} info-box shadow-box h-full`}
        >
            <a
                className="overlay-link"
                href={item.href}
                aria-label={item.ariaLabel}
            />

            <img
                src={HOME_ASSETS.background}
                alt=""
                className="bg-img"
            />

            {item.type === "services" ? (
                <div className="icon-boxes">
                    <i className="iconoir-camera" />
                    <i className="iconoir-design-pencil" />
                    <i className="iconoir-color-filter" />
                    <i className="iconoir-dev-mode-phone" />
                </div>
            ) : (
                item.image && (
                    <img
                        src={item.image}
                        alt={item.imageAlt ?? ""}
                    />
                )
            )}

            <div className="d-flex align-items-center justify-content-between">
                <div className="infos">
                    <h4>{item.label}</h4>
                    <h1>{item.heading}</h1>
                </div>

                <a
                    href={item.href}
                    className="about-btn"
                    aria-label={item.ariaLabel}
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