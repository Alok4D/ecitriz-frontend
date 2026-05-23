import ProjectCard from "./ProjectCard";


export default function NewProjectsSection() {
    return (
        <section className="mb-10">
            <h2 className="mb-1 text-lg font-semibold text-orange-600">New Submitted Projects</h2>
            <p className="mb-4 text-sm text-muted-foreground">
                New submitted projects you haven’t reviewed yet
            </p>
            <ProjectCard />
        </section>
    );
}