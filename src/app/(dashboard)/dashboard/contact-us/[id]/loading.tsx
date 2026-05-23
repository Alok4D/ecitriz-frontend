export default function ContactDetailsLoading() {
  return (
    <div className="min-h-screen py-6 lg:py-8 animate-pulse">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-full">
        {/* Title Section */}
        <div className="mb-6">
          <div className="h-9 w-1/4 bg-gray-200 rounded-lg mb-2"></div>
          <div className="h-5 w-1/3 bg-gray-100 rounded-lg"></div>
        </div>

        {/* Content Section */}
        <div className="border-t border-gray-100 mt-8 pt-8 space-y-8">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="flex flex-col sm:flex-row gap-4 sm:gap-12">
              <div className="h-5 w-40 bg-gray-100 rounded shrink-0"></div>
              {i === 4 ? (
                <div className="h-32 bg-gray-50 rounded-xl flex-1"></div>
              ) : (
                <div className="h-5 w-1/2 bg-gray-50 rounded"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
