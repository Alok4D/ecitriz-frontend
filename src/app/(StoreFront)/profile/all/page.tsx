import TrainerHeader from "./_components/TrainerHeader";
import SubmittedProjectRow from "./_components/SubmittedProjectRow";

export default function AllProjectsPage() {
  const projects = [
    { id: "p1", title: "Everyday Coffee Cup", hasComment: true },
    { id: "p2", title: "Everyday Coffee Cup", hasComment: true },
  ];

  return (
    <div className="space-y-10 bg-white px-4 sm:p-6 lg:px-8 rounded-xl shadow-none">
      <TrainerHeader />

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
        <h2 className="text-3xl font-semibold text-orange-600">
          Submitted Projects
        </h2>

        <div className="mt-6 space-y-6">
          {projects.map((p) => (
            <SubmittedProjectRow key={p.id} projectId={p.id} title={p.title} hasComment={p.hasComment} />
          ))}
        </div>
      </div>
    </div>
  );
}
