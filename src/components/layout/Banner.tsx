"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const Banner = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: 0.4,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-13 py-8 md:py-15 px-4 md:px-4 lg:px-2"
    >
      <div className="flex justify-start items-start flex-col w-full md:w-195">
        <motion.h2
          variants={itemVariants}
          className="text-[#161616] text-[18px] sm:text-[48px] md:text-[24px] lg:text-[64px] font-semibold mb-4 md:mb-0 leading-tight md:leading-20"
        >
          Systematic Innovation Powered by AI
        </motion.h2>
        <motion.span
          variants={itemVariants}
          className="text-[14px] sm:text-[15px] md:text-[16px] text-[#6D6D6D] mb-6 md:mb-8"
        >
          Our AI-powered Innovation Lab helps you analyze challenges
          systematically, uncover hidden contradictions, and apply proven TRIZ
          principles to generate stronger, more feasible solutions.
        </motion.span>
        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#F86502] text-[#EEF2FF] px-6 py-3 cursor-pointer rounded-md shadow-lg shadow-orange-500/20 active:bg-orange-600 transition-colors"
        >
          Get Started
        </motion.button>
      </div>
      <motion.div
        variants={imageVariants}
        className="w-full md:w-auto"
      >
        <Image
          src="/images/banner-image/Banner-image.png"
          alt="Hero Image"
          width={600}
          height={488}
          className="w-full h-auto md:h-122"
        />
      </motion.div>
    </motion.div>
  );
};

export default Banner;
