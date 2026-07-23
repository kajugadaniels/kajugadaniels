"use client";

import Image from "next/image";
import {
    type FormEvent,
    useState,
} from "react";

type SubmissionStatus =
    | "error"
    | "idle"
    | "submitting"
    | "success";

interface ContactApiResponse {
    message?: string;
}

export function ContactForm() {
    const [status, setStatus] =
        useState<SubmissionStatus>("idle");

    const [feedbackMessage, setFeedbackMessage] =
        useState("");

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>,
    ): Promise<void> {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        setStatus("submitting");
        setFeedbackMessage("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                body: formData,
            });

            const result =
                (await response.json()) as ContactApiResponse;

            if (!response.ok) {
                throw new Error(
                    result.message ??
                    "Your message could not be sent.",
                );
            }

            form.reset();

            setStatus("success");
            setFeedbackMessage(
                result.message ??
                "Your message was sent successfully.",
            );
        } catch (error) {
            setStatus("error");

            setFeedbackMessage(
                error instanceof Error
                    ? error.message
                    : "Something went wrong while sending your message.",
            );
        }
    }

    return (
        <div
            data-aos="zoom-in"
            className="contact-form"
        >
            <div className="shadow-box">
                <Image
                    src="/assets/images/bg1.png"
                    alt=""
                    className="bg-img"
                    width={800}
                    height={700}
                    aria-hidden="true"
                />

                <Image
                    src="/assets/images/icon3.png"
                    alt=""
                    width={43}
                    height={42}
                    aria-hidden="true"
                />

                <h2>
                    Let&apos;s build reliable{" "}
                    <span>software together.</span>
                </h2>

                <p className="visually-hidden">
                    Send KAJUGA Daniels a message about a
                    software engineering opportunity,
                    collaboration, or technical project.
                </p>

                <form onSubmit={handleSubmit}>
                    {status === "success" && (
                        <div
                            className="alert alert-success messenger-box-contact__msg"
                            role="status"
                        >
                            {feedbackMessage}
                        </div>
                    )}

                    {status === "error" && (
                        <div
                            className="alert alert-danger messenger-box-contact__msg"
                            role="alert"
                        >
                            {feedbackMessage}
                        </div>
                    )}

                    <div className="input-group">
                        <label
                            className="visually-hidden"
                            htmlFor="full-name"
                        >
                            Full name
                        </label>

                        <input
                            type="text"
                            name="fullName"
                            id="full-name"
                            placeholder="Full name *"
                            autoComplete="name"
                            minLength={2}
                            maxLength={100}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label
                            className="visually-hidden"
                            htmlFor="email"
                        >
                            Email address
                        </label>

                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="Email address *"
                            autoComplete="email"
                            maxLength={254}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label
                            className="visually-hidden"
                            htmlFor="subject"
                        >
                            Message subject
                        </label>

                        <input
                            type="text"
                            name="subject"
                            id="subject"
                            placeholder="Subject *"
                            minLength={3}
                            maxLength={150}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label
                            className="visually-hidden"
                            htmlFor="message"
                        >
                            Message
                        </label>

                        <textarea
                            name="message"
                            id="message"
                            placeholder="Tell me about your project or opportunity *"
                            minLength={10}
                            maxLength={5000}
                            rows={6}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <button
                            className="theme-btn submit-btn"
                            type="submit"
                            disabled={status === "submitting"}
                        >
                            {status === "submitting"
                                ? "Sending..."
                                : "Send Message"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}