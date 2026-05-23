import ProjectCard from "./ProjectCard";

interface AllProjectsSectionProps {
  traineeId: string;
}

export default function AllProjectsSection({ traineeId }: AllProjectsSectionProps) {
  const projects = [
    {
      id: "p1",
      title: "Everyday Coffee Cup",
      description:
        "Whether it’s piping hot coffee or an ice-cold refreshment, this mug keeps your beverages.",
    },
    {
      id: "p2",
      title: "Another Project",
      description: "This is another example project description.",
    },
    {
      id: "p3",
      title: "Everyday Coffee Cup",
      description:
        "Whether it’s piping hot coffee or an ice-cold refreshment, this mug keeps your beverages.",
    },
    {
      id: "p4",
      title: "Another Project",
      description: "This is another example project description.",
    },
  ];

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-orange-600">All Project</h2>
        <p className="text-sm text-muted-foreground">
          All the projects that client submitted till date (Trainee: {traineeId})
        </p>
      </div>

      <div className="space-y-3">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            projectId={p.id}
            title={p.title}
            description={p.description}
            showDelete
          />
        ))}
      </div>
    </section>
  );
}
