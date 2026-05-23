import Link from "next/link";

export default function DecisionRule() {
  return (
    <div className="flex items-center justify-center ">
      <div className="w-full py-12.5">
        {/* Title */}
        <h1 className="text-center text-3xl md:text-4xl font-bold text-orange-500 mb-4">
          A simple rule to choose correctly:
        </h1>

        {/* Question */}
        <div className="mb-4">
          <p className="text-center text-gray-800 text-base md:text-lg">
            Ask:{" "}
            <span className="font-semibold">
              &apos;During the key function I&apos;m improving, is this thing
              intended to be repositioned?&apos;
            </span>
          </p>
        </div>

        {/* Options */}
        <div className="space-y-2 mb-8 flex justify-center items-center flex-col">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-orange-500 rounded-full flex-shrink-0"></div>
            <p className="text-gray-700">
              <span className="font-semibold">Yes</span> - Moving object
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-orange-500 rounded-full flex-shrink-0"></div>
            <p className="text-gray-700">
              <span className="font-semibold">No,</span> it&apos;s the base /
              reference / support
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
        <Link href="/technicalparameters/moving-object">
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg">
            Moving Objects
          </button>
        </Link>
        <Link href="/technicalparameters/moving-object-triz">
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg">
            Moving Object (TRIZ)
          </button>
        </Link>
        </div>
      </div>
    </div>
  );
}
