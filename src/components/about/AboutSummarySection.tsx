import Image from "next/image";

import { ABOUT_PROFILE } from "@/constants/about";

export function AboutSummarySection() {
    return (
        <div className="d-flex about-me-wrap align-items-start gap-24">
            <div data-aos="zoom-in">
                <div className="about-image-box shadow-box">
                    <Image
                        src="/assets/images/bg1.png"
                        alt=""
                        className="bg-img"
                        width={600}
                        height={600}
                        aria-hidden="true"
                    />

                    <div className="image-inner">
                        <Image
                            src="/assets/images/me2.png"
                            alt={`${ABOUT_PROFILE.name}, software engineer in Kigali, Rwanda`}
                            width={420}
                            height={420}
                            priority
                        />
                    </div>
                </div>
            </div>

            <div className="about-details" data-aos="zoom-in">
                <h1 className="section-heading" data-aos="fade-up">
                    <Image
                        src="/assets/images/star-2.png"
                        alt=""
                        width={32}
                        height={32}
                        aria-hidden="true"
                    />

                    <span>Professional Summary</span>

                    <Image
                        src="/assets/images/star-2.png"
                        alt=""
                        width={32}
                        height={32}
                        aria-hidden="true"
                    />
                </h1>

                <div className="about-details-inner shadow-box">
                    <Image
                        src="/assets/images/icon2.png"
                        alt=""
                        width={43}
                        height={42}
                        aria-hidden="true"
                    />

                    <p className="visually-hidden">{ABOUT_PROFILE.headline}</p>

                    <h2>{ABOUT_PROFILE.name}</h2>

                    <p>{ABOUT_PROFILE.summary}</p>

                    <p>{ABOUT_PROFILE.extendedSummary}</p>
                </div>
            </div>
        </div>
    );
}