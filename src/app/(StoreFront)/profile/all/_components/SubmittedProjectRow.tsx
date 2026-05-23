import Image from "next/image";
import Link from "next/link";

export default function SubmittedProjectRow({
  projectId,
  title,
  hasComment,
}: {
  projectId: string;
  title: string;
  hasComment?: boolean;
}) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative h-28 w-full overflow-hidden rounded-lg bg-gray-100 sm:h-28 sm:w-44">
            <Image src="/images/project/mug.png" alt="project" fill className="object-cover" />
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Whether it’s piping hot coffee in the morning or an ice-cold refreshment in the afternoon, this mug keeps your beverages
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <button className="text-sm font-medium text-orange-600 hover:underline">
                Cancel Submission
              </button>

              <button className="h-10 rounded-lg border border-orange-300 px-6 text-sm font-semibold text-orange-600 hover:bg-orange-50">
                Generate Report
              </button>

              <Link
                href={`/profile/all/${projectId}`}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-orange-500 px-6 text-sm font-semibold text-white hover:bg-orange-600"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>

      {hasComment && (
        <div className="rounded-lg border bg-white px-4 py-3 text-sm text-orange-600">
          Your Trainer viewed and left comment on your project
        </div>
      )}
    </div>
  );
}
