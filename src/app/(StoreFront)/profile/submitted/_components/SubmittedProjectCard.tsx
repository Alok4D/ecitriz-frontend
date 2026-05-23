import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface SubmittedProjectCardProps {
  projectId: string;
  title: string;
  description: string;
  submittedBy: string;
  submittedOn: string;
  imageUrl: string;
}

export default function SubmittedProjectCard({
  projectId,
  title,
  description,
  submittedBy,
  submittedOn,
  imageUrl,
}: SubmittedProjectCardProps) {
  return (
    <Card className="rounded-xl border bg-white shadow-sm">
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-5">
        {/* Image */}
        <div className="shrink-0">
          <div className="h-[140px] w-full overflow-hidden rounded-lg bg-gray-100 sm:h-[150px] sm:w-[190px]">
            <Image
              src={imageUrl}
              alt={title}
              width={380}
              height={300}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
            {title}
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div className="mt-4 space-y-1 text-sm">
            <p className="text-muted-foreground">
              Submitted by: <span className="font-semibold text-gray-900">{submittedBy}</span>
            </p>
            <p className="text-emerald-600">Submitted on: {submittedOn}</p>
          </div>

          <div className="mt-5">
            <Button asChild className="h-10 rounded-md bg-orange-500 px-10 hover:bg-orange-600">
              <Link href={`/profile/projects/${projectId}`}>View Project</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
