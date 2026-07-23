import Link from "next/link";

import type {
    CredentialRecognition,
    CredentialSkill,
} from "@/constants/credentials";

interface CredentialSkillsSectionProps {
    items: CredentialSkill[];
    title: string;
}

export function CredentialSkillsSection({
    items,
    title,
}: CredentialSkillsSectionProps) {
    const headingId = `${title.toLowerCase().replaceAll(" ", "-")}-heading`;

    return (
        <section
            className="skills-wrap"
            aria-labelledby={headingId}
        >
            <h2 id={headingId} data-aos="fade-up">
                {title}
            </h2>

            <div className="d-grid skill-items gap-24 flex-wrap">
                {items.map((item) => (
                    <article
                        className="skill-item"
                        data-aos="zoom-in"
                        key={item.name}
                    >
                        <span className="percent">{item.value}</span>
                        <h3 className="name">{item.name}</h3>
                        <p>{item.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

interface CredentialRecognitionSectionProps {
    items: CredentialRecognition[];
}

export function CredentialRecognitionSection({
    items,
}: CredentialRecognitionSectionProps) {
    return (
        <section
            className="skills-wrap awards-wrap"
            aria-labelledby="recognition-heading"
        >
            <h2 id="recognition-heading" data-aos="fade-up">
                Recognition
            </h2>

            <div className="d-grid skill-items gap-24 flex-wrap">
                {items.map((item) => (
                    <article
                        className="skill-item"
                        data-aos="zoom-in"
                        key={item.name}
                    >
                        <span className="percent">{item.value}</span>

                        <h3 className="name">{item.name}</h3>

                        <p>{item.description}</p>

                        <Link
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${item.name}`}
                        >
                            View source
                        </Link>
                    </article>
                ))}
            </div>
        </section>
    );
}