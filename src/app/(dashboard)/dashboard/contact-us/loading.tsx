export default function ContactUsLoading() {
  return (
    <div className="pt-6 pb-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="h-10 w-48 bg-gray-200 rounded-lg"></div>
        <div className="flex items-center gap-4">
          <div className="h-10 w-32 bg-gray-200 rounded-lg"></div>
          <div className="h-10 w-64 bg-gray-200 rounded-full"></div>
        </div>
      </div>

      {/* Table Skeleton */}
      <div className="space-y-4">
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
          <div className="h-12 bg-[#EF8D4D]/20"></div>
          <div className="divide-y divide-gray-100">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-16 flex items-center px-6 gap-4">
                <div className="h-4 w-1/4 bg-gray-100 rounded"></div>
                <div className="h-4 w-1/4 bg-gray-100 rounded"></div>
                <div className="h-4 w-1/6 bg-gray-100 rounded"></div>
                <div className="h-4 w-1/4 bg-gray-100 rounded"></div>
                <div className="h-4 w-20 bg-gray-100 rounded ml-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
