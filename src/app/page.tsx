import type { Metadata } from "next";

import { HomeAchievementSection } from "@/components/home/HomeAchievementSection";
import { HomeHeroSection } from "@/components/home/HomeHeroSection";
import { HomeServicesSection } from "@/components/home/HomeServicesSection";

export const metadata: Metadata = {
    title: "Daniels KAJUGA | Software Engineer in Kigali, Rwanda",
    description:
        "Portfolio of Daniels KAJUGA, a software engineer and full-stack developer in Kigali building web applications, mobile products, backend systems, APIs, and AI-powered software.",
    keywords: [
        "Daniels KAJUGA",
        "Daniels KAJUGA",
        "software engineer Rwanda",
        "software engineer Kigali",
        "full-stack developer Rwanda",
        "software developer Rwanda",
        "backend developer Rwanda",
        "Next.js developer Rwanda",
        "mobile application developer Rwanda",
        "API developer Rwanda",
        "AI software developer Rwanda",
        "NEXCODE Africa",
    ],
    authors: [
        {
            name: "Daniels KAJUGA",
            url: "https://www.linkedin.com/in/kajuga-daniels",
        },
    ],
    creator: "Daniels KAJUGA",
    publisher: "Daniels KAJUGA",
    category: "Software Engineering",
    alternates: {
        canonical: "/",
    },
    openGraph: {
        type: "profile",
        title: "Daniels KAJUGA | Software Engineer & Full-Stack Developer",
        description:
            "Explore the software projects, technical experience, services, and professional profile of Daniels KAJUGA, a software engineer in Kigali, Rwanda.",
        siteName: "Daniels KAJUGA Portfolio",
        locale: "en_RW",
    },
    twitter: {
        card: "summary_large_image",
        title: "Daniels KAJUGA | Software Engineer & Full-Stack Developer",
        description:
            "Software engineer building reliable web applications, mobile products, backend systems, APIs, and AI-powered software from Kigali, Rwanda.",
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

export default function HomePage() {
    return (
        <main className="main-homepage">
            <section
                className="about-area"
                aria-labelledby="homepage-heading"
            >
                <h1
                    id="homepage-heading"
                    className="visually-hidden"
                >
                    Daniels KAJUGA — Software Engineer and Full-Stack Developer in Kigali,
                    Rwanda
                </h1>

                <div className="container">
                    <HomeHeroSection />
                    <HomeServicesSection />
                    <HomeAchievementSection />
                </div>
            </section>
        </main>
    );
}