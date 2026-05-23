import { techData } from "@/components/technicalParameters/techData";
import { notFound } from "next/navigation";


interface Props {
  params: {
    id: string;
  };
}

const TechnicalParametersDetails = ({ params }: Props) => {
  const parameter = techData.find(
    (item) => item.id === params.id
  );

  if (!parameter) return notFound();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img
        src={parameter.image}
        alt={parameter.title}
        className="w-full max-w-sm mb-6"
      />

      <h1 className="text-2xl font-bold mb-4">
        {parameter.id}. {parameter.title}
      </h1>

      <p className="text-gray-700 leading-relaxed">
        {parameter.explanation}
      </p>
    </div>
  );
};

export default TechnicalParametersDetails;
