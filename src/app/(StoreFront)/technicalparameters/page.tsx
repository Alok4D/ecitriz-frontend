"use client";
import DecisionRule from "@/components/technicalParameters/DecisionRule";
import Tech from "@/components/technicalParameters/Tech";
import TechnicalParametersDetails from "@/components/technicalParameters/TechnicalParametersDetails";

export default function Home() {
  return (
    <div>
      <div className="bg-[#f6f6f6]">
        <Tech />
      </div>
      <DecisionRule />
      <div className="bg-[#f6f6f6] py-32">
        <TechnicalParametersDetails />
      </div>
    </div>
  );
}
