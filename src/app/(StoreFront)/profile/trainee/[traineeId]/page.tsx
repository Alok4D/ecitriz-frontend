import AllProjectsSection from "../../your-trainee/_components/AllProjectsSection";
import TraineeHeader from "../../your-trainee/_components/TraineeHeader";

// In real app: fetch by traineeId from params
export default async function TraineeProjectsPage({
  params,
}: {
  params: { traineeId: string };
}) {
  const { traineeId } = params;

  // TODO: fetch trainee + projects using traineeId
  // const trainee = await getTrainee(traineeId)
  // const projects = await getProjectsByTrainee(traineeId)

  return (
    <div className="space-y-10">
      <TraineeHeader traineeId={traineeId} />
      <AllProjectsSection traineeId={traineeId} />
    </div>
  );
}
