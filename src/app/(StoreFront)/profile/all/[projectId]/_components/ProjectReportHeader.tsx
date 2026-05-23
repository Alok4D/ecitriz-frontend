import Image from "next/image";

export default function ProjectReportHeader({ projectId }: { projectId: string }) {
  return (
    <section className="space-y-6">
      <h1 className="text-center text-3xl font-semibold text-orange-600">
        Project Report
      </h1>

      <div className="space-y-5 text-sm leading-relaxed">
        <Row label="Developer:" value="Al Muntakim" />
        <Row label="Project Title:" value="Al Muntakim" />
        <Row label="The Object Type:" value="Moving Object" />

        <Row
          label="Product Details AS/IS:"
          value="Lorem ipsum dolor sit amet consectetur. Iaculis nulla aliquam cras amet morbi eu. Consectetur duis augue arcu interdum pulvinar. Nunc mauris faucibus praesent diam parturient morbi urna fermentum faucibus. Mauris aenean et eget imperdiet amet integer lectus. Et lacus ornare hac."
        />
        <Row
          label="BOM:"
          value="Lorem ipsum dolor sit amet consectetur. Iaculis nulla aliquam cras amet morbi eu. Consectetur duis augue arcu interdum pulvinar. Nunc mauris faucibus praesent diam parturient morbi urna fermentum faucibus. Mauris aenean et eget imperdiet amet integer lectus. Et lacus ornare hac."
        />
        <Row
          label="List Of Technical Specifications:"
          value="Lorem ipsum dolor sit amet consectetur. Iaculis nulla aliquam cras amet morbi eu. Consectetur duis augue arcu interdum pulvinar. Nunc mauris faucibus praesent diam parturient morbi urna fermentum faucibus. Mauris aenean et eget imperdiet amet integer lectus. Et lacus ornare hac."
        />
        <Row
          label="Problem Description:"
          value="Lorem ipsum dolor sit amet consectetur. Iaculis nulla aliquam cras amet morbi eu. Consectetur duis augue arcu interdum pulvinar. Nunc mauris faucibus praesent diam parturient morbi urna fermentum faucibus. Mauris aenean et eget imperdiet amet integer lectus. Et lacus ornare hac."
        />

        {/* Project type like screenshot */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="min-w-[180px] font-medium text-orange-600">
              Project Type:
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-orange-500 text-white">
                ✓
              </span>
              <span>Known Contradiction</span>
            </span>
          </div>

          <div className="flex items-center gap-3 pl-[180px]">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded border border-gray-300 bg-white" />
            <span>Unknown Contradiction</span>
          </div>
        </div>

        <div className="pt-2">
          <p className="font-medium text-orange-600">Current Product Photo:</p>

          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border bg-white"
              >
                <Image
                  src="/images/project/mug.png"
                  alt="product"
                  width={900}
                  height={520}
                  className="h-[240px] w-full object-cover sm:h-[260px]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Keep track of id for later */}
      <p className="sr-only">Project: {projectId}</p>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
      <span className="min-w-[180px] font-medium text-orange-600">{label}</span>
      <p className="text-gray-700">{value}</p>
    </div>
  );
}
