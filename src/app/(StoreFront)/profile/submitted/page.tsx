import SubmittedProjectsHeader from "./_components/SubmittedProjectsHeader";
import SubmittedProjectCard from "./_components/SubmittedProjectCard";

export default function SubmittedProjectsPage() {
  const projects = [
    {
      projectId: "p1",
      title: "Everyday Coffee Cup",
      description:
        "Whether it’s piping hot coffee in the morning or an ice-cold refreshment in the afternoon, this mug keeps your beverages",
      submittedBy: "Annie",
      submittedOn: "20-12-2025",
      imageUrl: "/images/project/mug.png",
    },
    {
      projectId: "p2",
      title: "Everyday Coffee Cup",
      description:
        "Whether it’s piping hot coffee in the morning or an ice-cold refreshment in the afternoon, this mug keeps your beverages",
      submittedBy: "Annie",
      submittedOn: "20-12-2025",
      imageUrl: "/images/project/mug.png",
    },
    {
      projectId: "p3",
      title: "Everyday Coffee Cup",
      description:
        "Whether it’s piping hot coffee in the morning or an ice-cold refreshment in the afternoon, this mug keeps your beverages",
      submittedBy: "Annie",
      submittedOn: "20-12-2025",
      imageUrl: "/images/project/mug.png",
    },
  ];

  return (
    <div className="space-y-6 bg-white p-4 sm:p-6 lg:p-8 rounded-xl shadow-none">
      <SubmittedProjectsHeader />

      <div className="space-y-5">
        {projects.map((p) => (
          <SubmittedProjectCard key={p.projectId} {...p} />
        ))}
      </div>
    </div>
  );
}
