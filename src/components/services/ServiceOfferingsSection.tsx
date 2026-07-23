import Image from "next/image";
import Link from "next/link";

import {
    SERVICE_PROFILE,
    SOFTWARE_SERVICES,
} from "@/constants/services";

function ServiceHeading() {
    return (
        <h1 className="section-heading" data-aos="fade-up">
            <Image
                src="/assets/images/star-2.png"
                alt=""
                width={32}
                height={32}
                aria-hidden="true"
            />

            <span>Software Services</span>

            <Image
                src="/assets/images/star-2.png"
                alt=""
                width={32}
                height={32}
                aria-hidden="true"
            />
        </h1>
    );
}

export function ServiceOfferingsSection() {
    return (
        <>
            <ServiceHeading />

            <div className="row">
                <div className="col-md-4">
                    <aside
                        className="service-sidebar"
                        data-aos="fade-right"
                        aria-label="Software service categories"
                    >
                        <div className="service-sidebar-inner shadow-box">
                            <ul>
                                {SOFTWARE_SERVICES.map((service) => (
                                    <li key={service.id}>
                                        <i
                                            className={`${service.icon} icon`}
                                            aria-hidden="true"
                                        />

                                        <Link href={`#${service.id}`}>
                                            {service.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>

                <div className="col-md-8">
                    <ServiceHeading />

                    <div
                        className="service-content-wrap"
                        data-aos="zoom-in"
                    >
                        <div className="service-content-inner shadow-box">
                            <div className="service-items">
                                {SOFTWARE_SERVICES.map((service) => (
                                    <article
                                        className="service-item"
                                        id={service.id}
                                        key={service.id}
                                    >
                                        <h2>{service.title}</h2>

                                        <p>{service.description}</p>
                                    </article>
                                ))}
                            </div>

                            <div className="service-contact-action">
                                <p>
                                    Need a dependable software engineer for a new product,
                                    existing platform, technical integration, or development
                                    collaboration?
                                </p>

                                <Link
                                    href="/contact"
                                    className="theme-btn"
                                    aria-label={`Contact ${SERVICE_PROFILE.name} about a software project`}
                                >
                                    Discuss Your Project
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}