import { trizPrinciples } from "@/data/trizPrinciples";
import PrincipleHeader from "@/components/triz/PrincipleHeader";
import PrincipleGrid from "@/components/triz/PrincipleGrid";

export default function TrizPage() {
  return (
    <>
      <div className="bg-[#f6f6f6]">
        <PrincipleHeader />
        <PrincipleGrid principles={trizPrinciples} />
      </div>
    </>
  );
}
