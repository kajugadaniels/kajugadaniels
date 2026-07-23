import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Works",
    description: "Explore all design, development, branding, and photography projects.",
};

interface Project {
    category: string;
    href: string;
    image: string;
    title: string;
}

const leftColumnProjects: Project[] = [
    {
        category: "WEB DESIGNING",
        href: "/works/dynamic",
        image: "/assets/images/project1.jpeg",
        title: "Dynamic",
    },
    {
        category: "PHOTOGRAPHY",
        href: "/works/diesel-h1",
        image: "/assets/images/project2.jpeg",
        title: "Diesel H1",
    },
];

const rightColumnProjectRows: Project[][] = [
    [
        {
            category: "MOBILE DESIGNING",
            href: "/works/seven-studio",
            image: "/assets/images/project3.jpeg",
            title: "Seven Studio",
        },
        {
            category: "BRANDING",
            href: "/works/raven-studio",
            image: "/assets/images/project4.jpeg",
            title: "Raven Studio",
        },
    ],
    [
        {
            category: "MOBILE DESIGNING",
            href: "/works/submarine",
            image: "/assets/images/project5.jpeg",
            title: "Submarine",
        },
        {
            category: "WEB DESIGNING",
            href: "/works/hydra-merc",
            image: "/assets/images/project6.jpeg",
            title: "Hydra Merc",
        },
    ],
];

interface ProjectCardProps {
    project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
    return (
        <div className="project-item shadow-box">
            <a
                className="overlay-link"
                href={project.href}
                aria-label={`View ${project.title} project`}
            />

            <img
                src="/assets/images/bg1.png"
                alt=""
                className="bg-img"
            />

            <div className="project-img">
                <img
                    src={project.image}
                    alt={`${project.title} project`}
                />
            </div>

            <div className="d-flex align-items-center justify-content-between">
                <div className="project-info">
                    <p>{project.category}</p>
                    <h1>{project.title}</h1>
                </div>

                <a
                    href={project.href}
                    className="project-btn"
                    aria-label={`View ${project.title} project details`}
                >
                    <img
                        src="/assets/images/icon.svg"
                        alt=""
                    />
                </a>
            </div>
        </div>
    );
}

function SectionHeading() {
    return (
        <h1 className="section-heading" data-aos="fade-up">
            <img
                src="/assets/images/star-2.png"
                alt=""
            />

            <span>All Projects</span>

            <img
                src="/assets/images/star-2.png"
                alt=""
            />
        </h1>
    );
}

export default function WorksPage() {
    return (
        <main className="main-workspage">
            <section className="projects-area">
                <div className="container">
                    <SectionHeading />

                    <div className="row">
                        <div className="col-md-4">
                            {leftColumnProjects.map((project) => (
                                <div data-aos="zoom-in" key={project.title}>
                                    <ProjectCard project={project} />
                                </div>
                            ))}
                        </div>

                        <div className="col-md-8">
                            <SectionHeading />

                            {rightColumnProjectRows.map((projectRow, rowIndex) => (
                                <div
                                    className="d-flex align-items-start gap-24"
                                    key={`project-row-${rowIndex}`}
                                >
                                    {projectRow.map((project) => (
                                        <div
                                            data-aos="zoom-in"
                                            className="flex-1"
                                            key={project.title}
                                        >
                                            <ProjectCard project={project} />
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}