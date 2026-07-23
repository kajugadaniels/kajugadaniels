"use client";

import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

interface AosInstance {
    init: (options?: Record<string, unknown>) => void;
    refresh: () => void;
    refreshHard: () => void;
}

declare global {
    interface Window {
        AOS?: AosInstance;
    }
}

const aosOptions = {
    duration: 1000,
    once: true,
};

function initializeAos(): void {
    if (!window.AOS) {
        return;
    }

    window.AOS.init(aosOptions);

    window.requestAnimationFrame(() => {
        window.AOS?.refreshHard();
    });
}

export function TemplateScripts() {
    const pathname = usePathname();

    useEffect(() => {
        const refreshTimer = window.setTimeout(() => {
            initializeAos();
        }, 50);

        return () => {
            window.clearTimeout(refreshTimer);
        };
    }, [pathname]);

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
                onReady={initializeAos}
            />

            <Script
                id="gridx-main"
                src="/assets/js/main.js"
                strategy="afterInteractive"
            />
        </>
    );
}