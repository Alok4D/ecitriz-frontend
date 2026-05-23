import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

interface ProjectDetailsTableProps {
  title: string;
  images: string[];
  description: string;
  features: string[];
}

export default function ProjectDetailsTable({
  title,
  images,
  description,
  features,
}: ProjectDetailsTableProps) {
  return (
    <div className="space-y-6">
      <h1 className="text-center text-2xl font-bold text-orange-500 sm:text-3xl">
        {title}
      </h1>

      <Card className="rounded-2xl bg-white shadow-lg ring-1 ring-black/5">
        <CardContent className="p-0">
          <table className="w-full border">
            <tbody>
              {/* Images Row */}
              <tr className="border-b">
                <td className="w-40 px-6 py-6 align-top text-sm font-semibold text-orange-500">
                  Image
                </td>
                <td className="pl-6 py-0">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-0">
                    {images.map((src, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-center border bg-white"
                      >
                        <Image
                          src={src}
                          alt="concept"
                          width={196}
                          height={196}
                          className="h-[150px] w-[150px] object-contain sm:h-[196px] sm:w-[196px]"
                        />
                      </div>
                    ))}
                  </div>
                </td>
              </tr>

              {/* Description Row */}
              <tr className="border-b">
                <td className="px-6 py-6 align-top text-sm font-semibold text-orange-500">
                  Description
                </td>
                <td className="px-6 py-6">
                  <p className="leading-relaxed text-gray-700">{description}</p>
                </td>
              </tr>

              {/* Features Row */}
              <tr>
                <td className="px-6 py-6 align-top text-sm font-semibold text-orange-500">
                  New Features
                </td>
                <td className="px-6 py-6">
                  <ul className="space-y-3">
                    {features.map((feature, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="flex-shrink-0 text-orange-500">●</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
