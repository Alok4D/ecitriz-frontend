"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const FAQItem = ({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) => {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full px-6 py-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <h3 className="text-lg font-semibold text-gray-900 text-left">
          {question}
        </h3>
        <ArrowDown
          size={24}
          className={`text-orange-500 shrink-0 ml-4 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-gray-600 leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = [
    {
      question: "What is TRIZ Master Services?",
      answer:
        "TRIZ Master Services is an AI-powered innovation platform that combines artificial intelligence with the TRIZ methodology to help users analyze problems, resolve contradictions, and develop stronger, more systematic solutions.",
    },
    {
      question: "Do I need prior knowledge of TRIZ to use this platform?",
      answer:
        "No prior knowledge is required. Our platform is designed to be user-friendly and accessible to everyone, regardless of their familiarity with TRIZ methodology. We provide guided tutorials and support to help you get started.",
    },
    {
      question: "How does AI help in the innovation process?",
      answer:
        "Our AI leverages machine learning algorithms to analyze your problems, suggest relevant TRIZ principles, identify potential solutions, and accelerate the innovation process. It works alongside human creativity to deliver comprehensive solutions.",
    },
    {
      question: "Who can use TRIZ Master Services?",
      answer:
        "TRIZ Master Services is designed for innovators, engineers, product managers, entrepreneurs, and anyone seeking to solve complex problems systematically. Whether you are an individual or part of a large organization, our platform scales to your needs.",
    },
    {
      question: "Is this a replacement for human creativity?",
      answer:
        "No, TRIZ Master Services is designed to enhance and amplify human creativity, not replace it. It serves as a powerful tool that helps you explore more possibilities and make better decisions by combining AI insights with your unique perspective and expertise.",
    },
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className=" py-16 lg:px-0 px-4 md:px-4 max-w-7xl mx-auto"
    >
      <div className="">
        {/* Header */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4">
            FAQ
          </h1>
          <p className="text-xl text-gray-600">
            Curious About TRIZ Master Services?
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Illustration */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
            }}
            className="lg:col-span-4 flex items-start justify-center"
          >
            <Image
              src="/images/faq/faq-image.jpg"
              alt="Illustration"
              width={600}
              height={600}
              className=""
            />
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
            }}
            className="lg:col-span-8"
          >
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden ">
              {faqData.map((item, index) => (
                <FAQItem
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex === index}
                  onToggle={() =>
                    setOpenIndex(openIndex === index ? -1 : index)
                  }
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
