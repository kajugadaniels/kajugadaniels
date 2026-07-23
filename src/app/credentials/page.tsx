import type { Metadata } from "next";

import { CredentialSidebar } from "@/components/credentials/CredentialSidebar";
import {
    CredentialRecognitionSection,
    CredentialSkillsSection,
} from "@/components/credentials/CredentialSkillsSection";
import { CredentialTimelineSection } from "@/components/credentials/CredentialTimelineSection";
import {
    CREDENTIAL_EDUCATION,
    CREDENTIAL_EXPERIENCE,
    CREDENTIAL_PROFILE,
    CREDENTIAL_RECOGNITION,
    CREDENTIAL_SKILLS,
} from "@/constants/credentials";

export const metadata: Metadata = {
    title: "Credentials | KAJUGA Daniels, Software Engineer",
    description:
        "Explore the software engineering experience, technical skills, education profile, open-source work, and professional recognition of KAJUGA Daniels in Kigali, Rwanda.",
    keywords: [
        "KAJUGA Daniels credentials",
        "Kajuga Daniels experience",
        "software engineer Rwanda",
        "full-stack developer Rwanda",
        "software developer Kigali",
        "Next.js developer Rwanda",
        "NestJS developer Rwanda",
        "Flutter developer Rwanda",
        "TypeScript developer Rwanda",
        "NEXCODE Africa",
    ],
    authors: [
        {
            name: CREDENTIAL_PROFILE.name,
            url: CREDENTIAL_PROFILE.linkedinUrl,
        },
    ],
    creator: CREDENTIAL_PROFILE.name,
    category: "technology",
    alternates: {
        canonical: "/credentials",
    },
    openGraph: {
        type: "profile",
        title: "Credentials | KAJUGA Daniels",
        description:
            "Software engineering experience, technical expertise, education profile, open-source work, and recognition.",
        siteName: "KAJUGA Daniels Portfolio",
        locale: "en_RW",
    },
    twitter: {
        card: "summary_large_image",
        title: "Credentials | KAJUGA Daniels",
        description:
            "Explore the experience, skills, open-source work, and professional background of software engineer KAJUGA Daniels.",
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

export default function CredentialsPage() {
    return (
        <main className="main-aboutpage">
            <section
                className="credential-area"
                aria-labelledby="credentials-page-heading"
            >
                <h1
                    id="credentials-page-heading"
                    className="visually-hidden"
                >
                    Professional credentials of KAJUGA Daniels, Software Engineer and
                    Full-Stack Developer
                </h1>

                <div className="container">
                    <div className="gx-row d-flex">
                        <CredentialSidebar />

                        <div className="credential-content flex-1">
                            <section
                                className="credential-about"
                                data-aos="zoom-in"
                                aria-labelledby="credentials-about-heading"
                            >
                                <h2 id="credentials-about-heading">
                                    Professional Profile
                                </h2>

                                <p>{CREDENTIAL_PROFILE.summary}</p>

                                <p>{CREDENTIAL_PROFILE.approach}</p>
                            </section>

                            <CredentialTimelineSection
                                className="credential-experience"
                                items={CREDENTIAL_EXPERIENCE}
                                title="Experience"
                            />

                            <CredentialTimelineSection
                                className="credential-education"
                                items={CREDENTIAL_EDUCATION}
                                title="Education"
                            />

                            <CredentialSkillsSection
                                items={CREDENTIAL_SKILLS}
                                title="Technical Skills"
                            />

                            <CredentialRecognitionSection
                                items={CREDENTIAL_RECOGNITION}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}