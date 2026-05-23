import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ProjectCardProps {
  projectId: string;
  title: string;
  description: string;
  showDelete?: boolean;
}

export default function ProjectCard({
  projectId,
  title,
  description,
  showDelete,
}: ProjectCardProps) {
  return (
    <Card className="mb-4">
      <CardContent className="flex gap-4 p-4">
        <Image
          src="/images/project/mug.png"
          alt="project"
          width={96}
          height={96}
          className="rounded-md"
        />

        <div className="flex-1">
          <p className="font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground">{description}</p>

          <div className="mt-3 flex gap-3">
            {/* ✅ Navigate to details page */}
            <Button asChild className="bg-orange-500 hover:bg-orange-600">
              <Link href={`/profile/projects/${projectId}`}>View Project</Link>
            </Button>

            {showDelete && (
              <Button variant="outline" className="border-red-400 text-red-500">
                Delete Project
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
