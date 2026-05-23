"use client";

import { CheckCircle, Lightbulb, Folder } from "lucide-react";
import { motion } from "framer-motion";

export default function AISupportCard() {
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

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="  flex items-center justify-center p-2 md:p-3 lg:p-0"
    >
      <div className="max-w-7xl mx-auto bg-[#FFFFFF] rounded-xl shadow-sm py-8 px-8">
        {/* Header Text */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          className="text-center mb-12"
        >
          <h1 className="text-xl md:text-3xl font-normal text-gray-800 md:leading-10 leading-7">
            AI supports you at every step—clarifying problems, summarizing
            research,{" "}
            <span className="text-orange-500 font-medium">
              suggesting solution paths, and documenting decisions—while
              ensuring responsible and trustworthy use.
            </span>
          </h1>
        </motion.div>

        {/* Features List */}
        <motion.div variants={containerVariants} className="space-y-3">
          <motion.div variants={itemVariants} className="flex items-start gap-4">
            <div className="shrink-0 mt-1">
              <CheckCircle className="w-6 h-6 text-gray-700" />
            </div>
            <div>
              <span className="text-lg font-semibold text-gray-800">
                Tools & templates:
              </span>
              <span className="text-lg text-gray-700 ml-1">
                problem framing, requirements, evaluation, commercialization
                checklists
              </span>
            </div>
          </motion.div>

          {/* TRIZ Toolset */}
          <motion.div variants={itemVariants} className="flex items-start gap-4">
            <div className="shrink-0 mt-1">
              <Lightbulb className="w-6 h-6 text-gray-700" />
            </div>
            <div>
              <span className="text-lg font-semibold text-gray-800">
                TRIZ toolset:
              </span>
              <span className="text-lg text-gray-700 ml-1">
                contradictions, inventive principles, and structured idea
                generation Training courses: guided lessons + practice tasks to
                build skill, not just knowledge.
              </span>
            </div>
          </motion.div>

          {/* Project Workspace */}
          <motion.div variants={itemVariants} className="flex items-start gap-4">
            <div className="shrink-0 mt-1">
              <Folder className="w-6 h-6 text-gray-700" />
            </div>
            <div>
              <span className="text-lg font-semibold text-gray-800">
                Project workspace:
              </span>
              <span className="text-lg text-gray-700 ml-1">
                save, iterate, compare concepts, and export professional outputs
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
