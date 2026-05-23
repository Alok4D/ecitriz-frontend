import AboutUsBanner from "@/components/aboutUs/AboutUsBanner";
import AISupportCard from "@/components/aboutUs/AISupportCard";
import OurProcess from "@/components/aboutUs/OurProcess";

const page = () => {
  return (
    <div className="bg-[#f6f6f6] pt-20 pb-32">
      <AboutUsBanner />
      <OurProcess />
      <AISupportCard />
    </div>
  );
};

export default page;
