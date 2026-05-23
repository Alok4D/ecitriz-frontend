/* eslint-disable @next/next/no-img-element */
"use client";

import { techData } from "./techData";

const TechnicalParametersDetails = () => {
  return (
    <div className="max-w-7xl mx-auto  sm:p-6 lg:p-0">
      <div className="overflow-x-auto rounded-xl">
        <table className="w-full border-collapse bg-gary-500 shadow-sm border ">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left p-4 font-semibold text-gray-900 w-20 border-r">
                NO.
              </th>
              <th className="text-left p-4 font-semibold text-gray-900 w-1/4 border-r">
                Title
              </th>
              <th className="text-left p-4 font-semibold text-gray-900">
                Explanation
              </th>
            </tr>
          </thead>
          <tbody>
            {techData.map((parameter, index) => (
              <tr
                key={parameter.id}
                id={`param-${parameter.id}`}
                className={`border-b border-gray-200 scroll-mt-24 transition-colors duration-500 target:bg-orange-50 ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <td className="p-4 align-top font-medium text-gray-900 border-r">
                  {parameter.id}.
                </td>
                <td className="p-4 align-top font-medium text-gray-900 border-r">
                  {parameter.title}
                </td>
                <td className="p-4 align-top text-gray-700 leading-relaxed">
                  {parameter.explanation ? (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: parameter.explanation.replace(
                          /\*\*(.*?)\*\*/g,
                          "<strong>$1</strong>"
                        ),
                      }}
                    />
                  ) : (
                    parameter.explanation
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TechnicalParametersDetails;
