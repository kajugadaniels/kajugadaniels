"use client";

import Script from "next/script";

export function TemplateScripts() {
    return (
        <>
            {/* jQuery must load first */}
            <Script
                id="template-jquery"
                src="/assets/js/jquery-3.6.4.js"
                strategy="beforeInteractive"
            />

            {/* Bootstrap depends on the page DOM and may use jQuery plugins */}
            <Script
                id="template-bootstrap"
                src="/assets/js/bootstrap.bundle.min.js"
                strategy="afterInteractive"
            />

            {/* AOS library */}
            <Script
                id="template-aos"
                src="/assets/js/aos.js"
                strategy="afterInteractive"
            />

            {/* The template's custom JavaScript must load last */}
            <Script
                id="template-main"
                src="/assets/js/main.js"
                strategy="afterInteractive"
            />
        </>
    );
}