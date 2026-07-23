import Link from "next/link";

import type { CredentialTimelineItem } from "@/constants/credentials";

interface CredentialTimelineSectionProps {
    className: string;
    items: CredentialTimelineItem[];
    title: string;
}

export function CredentialTimelineSection({
    className,
    items,
    title,
}: CredentialTimelineSectionProps) {
    return (
        <section
            className={`credential-edc-exp ${className}`}
            aria-labelledby={`${className}-heading`}
        >
            <h2
                id={`${className}-heading`}
                data-aos="fade-up"
            >
                {title}
            </h2>

            {items.map((item) => (
                <article
                    className="credential-edc-exp-item"
                    data-aos="zoom-in"
                    key={`${item.period}-${item.title}-${item.organization}`}
                >
                    <h3 className="visually-hidden">
                        {item.title} at {item.organization}
                    </h3>

                    <h4>{item.period}</h4>

                    <h3 aria-hidden="true">{item.title}</h3>

                    <h5>{item.organization}</h5>

                    <p>{item.description}</p>

                    {item.href && (
                        <Link
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View more information about ${item.title}`}
                        >
                            View verified details
                        </Link>
                    )}
                </article>
            ))}
        </section>
    );
}