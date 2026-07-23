import type { Metadata } from "next";

import { AboutCareerSection } from "@/components/about/AboutCareerSection";
import { AboutProfileSection } from "@/components/about/AboutProfileSection";
import { AboutSummarySection } from "@/components/about/AboutSummarySection";

export const metadata: Metadata = {
    title: "About KAJUGA Daniels | Software Engineer in Rwanda",
    description:
        "Learn about KAJUGA Daniels, a software engineer and full-stack developer in Kigali building web applications, mobile products, backend systems, APIs, and scalable software platforms.",
    keywords: [
        "KAJUGA Daniels",
        "Kajuga Daniels",
        "software engineer Rwanda",
        "software engineer Kigali",
        "full-stack developer Rwanda",
        "software developer Rwanda",
        "backend developer Rwanda",
        "Next.js developer Rwanda",
        "mobile developer Rwanda",
        "NEXCODE Africa",
    ],
    authors: [
        {
            name: "KAJUGA Daniels",
        },
    ],
    creator: "KAJUGA Daniels",
    openGraph: {
        type: "profile",
        title: "About KAJUGA Daniels | Software Engineer",
        description:
            "Discover the professional background, software-development experience, technical focus, and profiles of KAJUGA Daniels in Kigali, Rwanda.",
        siteName: "KAJUGA Daniels Portfolio",
        locale: "en_RW",
    },
    twitter: {
        card: "summary_large_image",
        title: "About KAJUGA Daniels | Software Engineer",
        description:
            "Software engineer and full-stack developer building dependable web, mobile, backend, and API solutions from Kigali, Rwanda.",
    },
    alternates: {
        canonical: "/about",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function AboutPage() {
    return (
        <main className="main-aboutpage">
            <section
                className="about-area"
                aria-labelledby="about-page-heading"
            >
                <h1
                    id="about-page-heading"
                    className="visually-hidden"
                >
                    About KAJUGA Daniels, Software Engineer and Full-Stack Developer
                </h1>

                <div className="container">
                    <AboutSummarySection />
                    <AboutCareerSection />
                    <AboutProfileSection />
                </div>
            </section>
        </main>
    );
}