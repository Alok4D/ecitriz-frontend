"use client";
import PrincipleCard from "./PrincipleCard";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  },
};

interface Principle {
  id: number;
  slug: string;
  title: string;
  number: string;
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

export default function PrincipleGrid({
  principles,
}: {
  principles: Principle[];
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 pb-20">
      <h1 className="text-8xl lg:text-[39px] font-semibold text-[#161616] font-Manrope text-center pb-16">
        40 TRIZ <span className="text-[#F86502]">Principal list</span>{" "}
      </h1>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8"
      >
        {principles.map((principle, index) => (
          <motion.div key={index} variants={itemVariants}>
            <PrincipleCard index={index} principle={principle} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
