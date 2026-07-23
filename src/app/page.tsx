import type { Metadata } from "next";

import { HomeAchievementSection } from "@/components/home/HomeAchievementSection";
import { HomeHeroSection } from "@/components/home/HomeHeroSection";
import { HomeServicesSection } from "@/components/home/HomeServicesSection";

export const metadata: Metadata = {
    title: "KAJUGA Daniels | Software Developer in Kigali, Rwanda",
    description:
        "Portfolio of KAJUGA Daniels, a Kigali-based software developer building web applications, mobile products, backend systems, and AI-powered tools.",
    keywords: [
        "KAJUGA Daniels",
        "Kajuga Daniels portfolio",
        "software developer Rwanda",
        "software developer Kigali",
        "web developer Rwanda",
        "mobile application developer Rwanda",
        "Next.js developer Rwanda",
        "backend developer Rwanda",
        "AI developer Rwanda",
        "NEXCODE Africa",
    ],
    authors: [
        {
            name: "KAJUGA Daniels",
            url: "https://www.linkedin.com/in/kajuga-daniels",
        },
    ],
    creator: "KAJUGA Daniels",
    publisher: "KAJUGA Daniels",
    category: "technology",
    openGraph: {
        type: "profile",
        title: "KAJUGA Daniels | Software Developer & Product Builder",
        description:
            "Explore the software projects, technical experience, services, and professional profile of KAJUGA Daniels in Kigali, Rwanda.",
        siteName: "KAJUGA Daniels Portfolio",
        locale: "en_RW",
    },
    twitter: {
        card: "summary_large_image",
        title: "KAJUGA Daniels | Software Developer & Product Builder",
        description:
            "Software developer building practical web, mobile, backend, and AI-powered products from Kigali, Rwanda.",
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
                <h1 id="homepage-heading" className="visually-hidden">
                    KAJUGA Daniels — Software Developer and Product Builder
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