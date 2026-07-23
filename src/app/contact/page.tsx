import type { Metadata } from "next";

import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { CONTACT_PROFILE } from "@/constants/contact";

export const metadata: Metadata = {
    title:
        "Contact Daniels KAJUGA | Software Engineer in Rwanda",
    description:
        "Contact Daniels KAJUGA, a software engineer and full-stack developer in Kigali, Rwanda, for software development opportunities, technical collaborations, and product engineering projects.",
    keywords: [
        "contact Daniels KAJUGA",
        "hire software engineer Rwanda",
        "software engineer Kigali",
        "full-stack developer Rwanda",
        "software developer Kigali",
        "Next.js developer Rwanda",
        "NestJS developer Rwanda",
        "Flutter developer Rwanda",
        "backend developer Rwanda",
        "software development Rwanda",
    ],
    authors: [
        {
            name: CONTACT_PROFILE.name,
            url: CONTACT_PROFILE.linkedinUrl,
        },
    ],
    creator: CONTACT_PROFILE.name,
    category: "technology",
    alternates: {
        canonical: "/contact",
    },
    openGraph: {
        type: "profile",
        title:
            "Contact Daniels KAJUGA | Software Engineer",
        description:
            "Start a conversation with Daniels KAJUGA about software engineering, full-stack development, technical collaboration, or product development.",
        siteName: "Daniels KAJUGA Portfolio",
        locale: "en_RW",
    },
    twitter: {
        card: "summary_large_image",
        title:
            "Contact Daniels KAJUGA | Software Engineer",
        description:
            "Contact a Kigali-based software engineer for web, mobile, backend, API, and product development work.",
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

export default function ContactPage() {
    return (
        <main className="main-aboutpage">
            <section
                className="contact-area"
                aria-labelledby="contact-page-heading"
            >
                <h1
                    id="contact-page-heading"
                    className="visually-hidden"
                >
                    Contact Daniels KAJUGA, Software
                    Engineer and Full-Stack Developer
                </h1>

                <div className="container">
                    <div className="gx-row d-flex justify-content-between gap-24">
                        <ContactDetails />
                        <ContactForm />
                    </div>
                </div>
            </section>
        </main>
    );
}