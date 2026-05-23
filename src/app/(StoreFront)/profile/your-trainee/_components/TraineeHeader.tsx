import Image from "next/image";
import { Badge } from "@/components/ui/badge";

interface TraineeHeaderProps {
  traineeId: string; // required
}

export default function TraineeHeader({ traineeId }: TraineeHeaderProps) {
  // TODO: later fetch trainee info by traineeId
  return (
    <div className="mb-8 flex items-center gap-4 rounded-lg bg-orange-500 p-6 text-white">
      <Image
        src="/images/profile/default-avatar.png"
        alt="profile"
        width={72}
        height={72}
        className="rounded-md"
      />

      <div>
        <p className="text-lg font-semibold">Name: Annie</p>
        <p className="text-sm">Total Submitted Projects: 21</p>
        <p className="text-xs">Joined on: June 30 2025</p>
        <p className="text-xs">Trainee ID: {traineeId}</p>

        <Badge className="mt-2 bg-white text-orange-600 hover:bg-white">
          Submitted 1 new project
        </Badge>
      </div>
    </div>
  );
}
