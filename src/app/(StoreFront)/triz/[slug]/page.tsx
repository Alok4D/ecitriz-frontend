import { trizPrinciples } from "@/data/trizPrinciples";
import PrincipleDetails from "@/components/triz/PrincipleDetails";

const PrinciplePage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const principle = trizPrinciples.find((item) => item.slug === slug);

  if (!principle) return null;

  return <PrincipleDetails principle={principle} />;
};

export default PrinciplePage;
