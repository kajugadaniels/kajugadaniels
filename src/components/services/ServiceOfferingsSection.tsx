import Image from "next/image";
import Link from "next/link";

import {
    SERVICE_PROFILE,
    SOFTWARE_SERVICES,
} from "@/constants/services";

function ServiceHeading() {
    return (
        <h1 className="section-heading" data-aos="fade-up">
            <img
                src="/assets/images/star-2.png"
                alt=""
                aria-hidden="true"
            />

            <span>My Offerings</span>

            <img
                src="/assets/images/star-2.png"
                alt=""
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

                                        <Link href={`#${service.id}`} style={{ color: 'white', textTransform: 'uppercase', fontSize: '14px', fontWeight: '700' }}>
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
                                        <h2 style={{ fontSize: '15px' }}>{service.title}</h2>

                                        <p>{service.description}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}