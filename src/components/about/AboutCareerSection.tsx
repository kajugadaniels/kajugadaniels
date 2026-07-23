import Image from "next/image";
import Link from "next/link";

import {
    ABOUT_EDUCATION,
    ABOUT_EXPERIENCE,
    type AboutTimelineItem,
} from "@/constants/about";

interface TimelineCardProps {
    className: string;
    items: AboutTimelineItem[];
    title: string;
}

function TimelineCard({
    className,
    items,
    title,
}: TimelineCardProps) {
    return (
        <div className={`about-edc-exp ${className} shadow-box`}>
            <img
                src="/assets/images/bg1.png"
                alt=""
                className="bg-img"
                aria-hidden="true"
            />

            <h2 style={{ color: 'white', fontSize: '14px' }}>{title}</h2>

            <ul>
                {items.map((item) => (
                    <li key={`${item.period}-${item.title}`}>
                        <p className="date" style={{ fontSize: '13px' }}>{item.period}</p>

                        <h3>{item.title}</h3>

                        <p className="type" style={{ fontSize: '13px', marginBottom: '10px' }}>{item.organization}</p>

                        {item.description && <p style={{ fontSize: '12px' }}>{item.description}</p>}

                        {item.href && (
                            <Link
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${title.toLowerCase()} details on LinkedIn`}
                                style={{ color: 'white', fontSize: '12px', textDecoration: 'underline' }}
                            >
                                View details on LinkedIn
                            </Link>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function AboutCareerSection() {
    return (
        <div className="row mt-24">
            <div className="col-md-6" data-aos="zoom-in">
                <TimelineCard
                    className="about-experience"
                    items={ABOUT_EXPERIENCE}
                    title="EXPERIENCE"
                />
            </div>

            <div className="col-md-6" data-aos="zoom-in">
                <TimelineCard
                    className="about-education"
                    items={ABOUT_EDUCATION}
                    title="EDUCATION"
                />
            </div>
        </div>
    );
}