import type { Metadata } from "next";
import type { ReactNode } from "react";
import { TemplateScripts } from "@/components/shared/TemplateScripts";

import "./globals.css";

export const metadata: Metadata = {
    title: "KAJUGA Daniels | Full Stack Developer",
    description: "Personal portfolio website",
};

interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
    return (
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />

                {/* Google Fonts */}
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

                {/* Iconoir */}
                <link
                    rel="stylesheet"
                    href="https://cdn.jsdelivr.net/gh/iconoir-icons/iconoir@main/css/iconoir.css"
                />

                {/* Original template styles — preserve this order */}
                <link
                    rel="stylesheet"
                    href="/assets/css/bootstrap.min.css"
                />
                <link rel="stylesheet" href="/assets/css/aos.css" />
                <link rel="stylesheet" href="/assets/css/style.css" />
            </head>

            <body>
                {children}
                <TemplateScripts />
            </body>
        </html>
    );
}