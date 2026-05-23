import ProjectDetailsView from "./_components/ProjectDetailsView";

export default async function ProjectDetailsPage({
  params,
}: {
  params: { projectId: string };
}) {
  const { projectId } = params;

  // TODO: fetch project by projectId
  // const project = await getProjectById(projectId)

  return (
    <div className="space-y-6">
      <ProjectDetailsView projectId={projectId} />
    </div>
  );
}
