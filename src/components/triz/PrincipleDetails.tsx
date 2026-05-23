/* eslint-disable @next/next/no-img-element */
interface Principle {
  id: number;
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  cardLogo: string[];
  commonMoves: {
    title: string;
    description: string;
  }[];
  whyItWorks: {
    heading: string;
    subheading: string;
    benefits: {
      title: string;
      description: string;
      icon?: string;
    }[];
  };
  images: {
    url: string;
    caption: string;
    alt: string;
  }[];
}

export default function TrizPrincipleDetail({
  principle,
}: {
  principle: Principle;
}) {
  return (
    <div className=" bg-[#f6f6f6] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto  bg-[#FFFFFF] p-6 rounded-md">
        {/* Header with Title */}
        <h1 className="text-5xl font-bold text-orange-600 mb-8">
          {principle.number}: {principle.title.toUpperCase()}
        </h1>

        {/* First Section - Definition */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12 items-center justify-center">
          <div className="lg:col-span-2">
            {/* Left Column - Text Definition */}
            <div className="lg:col-span-2">
              <div className="bg-[#fdfdfd] border border-gray-200 rounded-lg p-8 h-full">
                <p className="text-gray-800 leading-relaxed">
                  <span className="font-semibold">{principle.title}</span> is{" "}
                  {principle.description}
                </p>
              </div>
            </div>

            {/* Common Moves Section */}
            <div className="mb mt-3 bg-[#fdfdfd] border border-gray-200 rounded-lg p-8 h-auto">
              <h2 className="text-2xl font-bold text-orange-600 mb-6">
                This principle is expressed in three common moves:
              </h2>
              <div className="space-y-4 ml-6">
                {principle.commonMoves.map((move, index) => (
                  <div key={index} className="flex items-start">
                    <span className="text-orange-600 font-bold mr-4">•</span>
                    <p className="text-gray-800">
                      <span className="font-semibold">{move.title}</span>
                      {move.description && (
                        <span className="text-gray-700">
                          {" "}
                          {move.description}
                        </span>
                      )}
                      {!move.description && <span>;</span>}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Images Grid */}
          <div className="lg:col-span-1">
            <div className="grid grid-cols-2 gap-3 h-full">
              {principle.images.map((image, index) => (
                <div
                  key={index}
                  className="relative group rounded-md overflow-hidden bg-[#fdfdfd]"
                >
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-42.5 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-80 text-[#fdfdfd] text-[10px] font-bold py-2 px-1 text-center">
                    {image.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why It Works Section */}
        <div className="bg-[#fdfdfd] rounded-xl  p-8 border border-[#E3E3E3]">
          <h2 className="text-2xl font-semibold text-orange-500 mb-4">
            {principle.whyItWorks.heading}
          </h2>

          <p className="text-gray-900 font-semibold mb-6">
            {principle.whyItWorks.subheading}
          </p>

          <div className="space-y-4">
            {principle.whyItWorks.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start">
                <span className="font-semibold text-gray-900 mr-2">
                  {index + 1}.
                </span>
                <div>
                  <span className="font-semibold text-gray-900">
                    {benefit.title}:
                  </span>
                  <span className="text-gray-700"> {benefit.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
