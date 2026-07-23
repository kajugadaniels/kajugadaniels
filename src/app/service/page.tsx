import type { Metadata } from "next";

import { ServiceOfferingsSection } from "@/components/services/ServiceOfferingsSection";
import { ServiceProfileSection } from "@/components/services/ServiceProfileSection";
import { SERVICE_PROFILE } from "@/constants/services";

export const metadata: Metadata = {
    title: "Software Engineering Services | Daniels KAJUGA",
    description:
        "Explore full-stack development, backend API engineering, mobile application development, and AI integration services offered by Daniels KAJUGA, a software engineer in Kigali, Rwanda.",
    keywords: [
        "Daniels KAJUGA services",
        "software engineering services Rwanda",
        "full-stack developer Rwanda",
        "software developer Kigali",
        "backend API development Rwanda",
        "mobile application developer Rwanda",
        "AI integration developer Rwanda",
        "Next.js developer Rwanda",
        "NestJS developer Rwanda",
        "Flutter developer Rwanda",
    ],
    authors: [
        {
            name: SERVICE_PROFILE.name,
            url: SERVICE_PROFILE.linkedinUrl,
        },
    ],
    creator: SERVICE_PROFILE.name,
    category: "technology",
    alternates: {
        canonical: "/service",
    },
    openGraph: {
        type: "website",
        title: "Software Engineering Services | Daniels KAJUGA",
        description:
            "Professional full-stack, backend, mobile application, API, and AI integration services from Kigali, Rwanda.",
        siteName: "Daniels KAJUGA Portfolio",
        locale: "en_RW",
    },
    twitter: {
        card: "summary_large_image",
        title: "Software Engineering Services | Daniels KAJUGA",
        description:
            "Full-stack development, backend systems, mobile applications, and AI integration services.",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
};

export default function ServicePage() {
    return (
        <main className="main-homepage">
            <section
                className="service-area"
                aria-labelledby="service-page-heading"
            >
                <h1
                    id="service-page-heading"
                    className="visually-hidden"
                >
                    Software engineering services offered by Daniels KAJUGA
                </h1>

                <div className="container">
                    <ServiceOfferingsSection />
                    <ServiceProfileSection />
                </div>
            </section>
        </main>
    );
}