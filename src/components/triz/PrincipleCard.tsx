
import Link from "next/link";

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
    }[];
  };
  images: {
    url: string;
    caption: string;
    alt: string;
  }[];
}

export default function PrincipleCard({ principle, index }: { principle: Principle, index: number }) {
  // Debug: Check if cardLogo exists
  console.log('Principle data:', principle.title, 'cardLogo:', principle.cardLogo);
  
  return (
    <Link href={`/triz/${principle.slug}`} className="group text-center">
      <div className="  transition-all duration-300 group-hover:-translate-y-1">
        <div className="relative w-full h-48 mb-3">
          <img
            src={`/images/triz/image-${index+1}.png`}
            alt={principle.title}
            className="object-contain"
          />
        </div>
        <div className="flex gap justify-center items-center">
          <p className="text-sm text-[#000000]">{principle.number}</p>-
          <h3 className="text-sm font-medium text-gray-800 mt-1">
            {principle.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}
