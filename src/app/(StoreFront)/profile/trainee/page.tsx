import TrainerCode from "./_components/TrainerCode";
import NewlyJoinedSection from "./_components/NewlyJoinedSection";
import TraineeListSection from "./_components/TraineeListSection";

export default function ProfilePage() {
  return (
    <div className="space-y-10 bg-white px-4 sm:p-6 lg:px-8 rounded-xl shadow-none">
      <TrainerCode />
      <NewlyJoinedSection />
      <TraineeListSection />
    </div>
  );
}
