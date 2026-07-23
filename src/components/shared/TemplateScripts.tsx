"use client";

import Script from "next/script";

export function TemplateScripts() {
    return (
        <>
            <Script
                id="gridx-jquery"
                src="/assets/js/jquery-3.6.4.js"
                strategy="beforeInteractive"
            />

            <Script
                id="gridx-bootstrap"
                src="/assets/js/bootstrap.bundle.min.js"
                strategy="afterInteractive"
            />

            <Script
                id="gridx-aos"
                src="/assets/js/aos.js"
                strategy="afterInteractive"
            />

            <Script
                id="gridx-main"
                src="/assets/js/main.js"
                strategy="afterInteractive"
            />
        </>
    );
}