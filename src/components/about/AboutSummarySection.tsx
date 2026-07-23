import Image from "next/image";

import { ABOUT_PROFILE } from "@/constants/about";

export function AboutSummarySection() {
    return (
        <div className="d-flex about-me-wrap align-items-start gap-24">
            <div data-aos="zoom-in">
                <div className="about-image-box shadow-box">
                    <img
                        src="/assets/images/bg1.png"
                        alt=""
                        className="bg-img"
                        aria-hidden="true"
                    />

                    <div className="image-inner">
                        <img
                            src="/assets/images/me2.png"
                            alt={`${ABOUT_PROFILE.name}, software engineer in Kigali, Rwanda`}
                            priority
                        />
                    </div>
                </div>
            </div>

            <div className="about-details" data-aos="zoom-in">
                <h1 className="section-heading" data-aos="fade-up">
                    <img
                        src="/assets/images/star-2.png"
                        alt=""
                        aria-hidden="true"
                    />

                    <span>Professional Summary</span>

                    <img
                        src="/assets/images/star-2.png"
                        alt=""
                        aria-hidden="true"
                    />
                </h1>

                <div className="about-details-inner shadow-box">
                    <img
                        src="/assets/images/icon2.png"
                        alt=""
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