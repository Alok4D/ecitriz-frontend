import ProjectReportHeader from "./_components/ProjectReportHeader";
import TRIZPrinciplesTable from "./_components/TRIZPrinciplesTable";
import ImagePromptsTable from "./_components/ImagePromptsTable";
import ConceptSelectionTable from "./_components/ConceptSelectionTable";
import SelectedConceptTable from "./_components/SelectedConceptTable";
import { GeneratedConceptIdeasTable } from "./_components/GeneratedConceptIdeasTable";

export default function ProjectReportPage({
  params,
}: {
  params: { projectId: string };
}) {
  return (
    <div className="space-y-12">
      <ProjectReportHeader projectId={params.projectId} />

      <TRIZPrinciplesTable />
      <ImagePromptsTable />
      <GeneratedConceptIdeasTable />
      <ConceptSelectionTable />
      <SelectedConceptTable />
    </div>
  );
}
