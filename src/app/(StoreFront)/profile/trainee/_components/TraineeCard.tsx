import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TraineeCardProps {
  traineeId: string;
  name: string;
  totalSubmittedProjects: number;
  joinedOn: string;
  showStatus?: boolean;
}

export default function TraineeCard({
  traineeId,
  name,
  totalSubmittedProjects,
  joinedOn,
  showStatus,
}: TraineeCardProps) {
  return (
    <Card className="border bg-white shadow-sm">
      <CardContent className="flex items-center justify-between gap-4 p-4 sm:p-5">
        <div className="flex items-center gap-4">
          <Image
            src="/images/profile/default-avatar.png"
            alt="avatar"
            width={56}
            height={56}
            className="rounded-lg object-cover"
          />

          <div>
            <p className="font-semibold">Name: {name}</p>
            <p className="text-sm text-muted-foreground">
              Total Submitted Projects: {totalSubmittedProjects}
            </p>
            <p className="text-xs text-muted-foreground">Joined on: {joinedOn}</p>

            {showStatus && (
              <Badge className="mt-1 bg-green-100 text-green-700 hover:bg-green-100">
                Submitted 1 new project
              </Badge>
            )}
          </div>
        </div>

        {/* ✅ Navigate to trainee projects page */}
        <Button asChild className="bg-orange-500 hover:bg-orange-600">
          <Link href={`/profile/trainee/${traineeId}`}>View All Project</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
