import Image from "next/image";
import Link from "next/link";

interface TechCardProps {
  id: string;
  title: string;
  image: string;
}

export default function TechCard({ id, title, image }: TechCardProps) {
  return (
    <Link href={`#param-${id}`} className="group text-center block outline-none">
      <div className="transition-all duration-300 group-hover:-translate-y-1">
        <div className="relative w-full h-48 mb-4">
          <Image
            src={image}
            alt={title}
            fill
            className="object-contain"
            priority
          />
        </div>
        <div className="flex justify-center items-center text-nowrap">
          <p className="text-sm text-[#000000]">{id}</p>-
          <h3 className="text-sm font-medium text-gray-800 mt-1 group-hover:text-orange-600 transition-colors">
            {title}
          </h3>
        </div>
      </div>
    </Link>
  );
}
