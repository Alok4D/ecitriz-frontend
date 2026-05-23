import FAQ from "@/components/faq/components/FAQ";
import Banner from "@/components/layout/Banner";
import OurServices from "@/components/layout/OurServices";
import PricingSection from "@/components/layout/Pricing";
import WhatWeOffer from "@/components/layout/WhatWeOffer";

export default function HomePage() {
  return (
    <>
      <div className="">
       <div className="bg-[#f6f6f6] w-full">
         <Banner />
        <WhatWeOffer />
       </div>
        <OurServices />
        <div className="bg-[#f6f6f6] w-full">
          <PricingSection />
        <FAQ />
        </div>
      </div>
    </>
  );
}
