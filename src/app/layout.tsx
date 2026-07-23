import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { Footer } from "@/components/shared/Footer";
import { Header } from "@/components/shared/Header";
import { TemplateScripts } from "@/components/shared/TemplateScripts";

import "./globals.css";

export const metadata: Metadata = {
    title: {
        default: "Daniels KAJUGA - Personal Portfolio",
        template: "%s | Daniels KAJUGA",
    },
    description: "Personal portfolio website",
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
};

interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({
    children,
}: RootLayoutProps) {
    return (
        <html lang="en" data-scroll-behavior="smooth">
            <head>
                <meta httpEquiv="X-UA-Compatible" content="IE=edge" />

                <link rel="preconnect" href="https://fonts.googleapis.com" />

                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />

                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />

                <link
                    rel="stylesheet"
                    href="https://cdn.jsdelivr.net/gh/iconoir-icons/iconoir@main/css/iconoir.css"
                />

                <link
                    rel="stylesheet"
                    href="/assets/css/bootstrap.min.css"
                />

                <link rel="stylesheet" href="/assets/css/aos.css" />

                <link rel="stylesheet" href="/assets/css/style.css" />
            </head>

            <body>
                <Header />

                {children}

                <Footer />

                <TemplateScripts />
            </body>
        </html>
    );
}