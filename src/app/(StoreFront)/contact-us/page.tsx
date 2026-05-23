"use client";

import { Mail, MapPin, Phone, Loader2 } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useSubmitContactMutation } from "@/lib/feature/Contact/contactApi";
import { toast } from "sonner";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [submitContact, { isLoading }] = useSubmitContactMutation();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await submitContact(data).unwrap();
      if (response.success) {
        toast.success(response.message || "Message sent successfully!");
        reset();
      } else {
        toast.error(response.message || "Failed to send message");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong. Please try again.");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="bg-[#f7f7f7] py-20 px-4 lg:px-0"
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
        }}
        className="lg:pb-32 md:pb-12 pb-8"
      >
        <Image
          src="/images/contact-image/contactUs-image.jpg"
          alt="Contact Us"
          width={1000}
          height={1000}
          className="w-full lg:h-122 md:h-auto rounded-sm"
        />
      </motion.div>

      <motion.div
        variants={containerVariants}
        className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm p-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* LEFT CONTENT */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
            }}
          >
            <h2 className="text-3xl font-semibold text-[#161616] mb-4">
              Contact Us
            </h2>

            <p className="text-gray-500 max-w-md mb-8">
              Feel free to reach out via the form below, or contact us directly
              through email or phone. We look forward to connecting with you and
              ensuring your next cannoli experience is nothing short of
              delightful!
            </p>

            <div className="space-y-4 text-gray-600">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <span>example@teamwebflow.com</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5" />
                <span>The Cannoli Shop &nbsp; New York, NY 10001</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <span>124 214 4521</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            variants={{
              hidden: { opacity: 0, x: 30 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
            }}
            className="space-y-6"
          >
            <div>
              <label className="text-sm text-gray-600">Name</label>
              <input
                {...register("name", { required: "Name is required" })}
                type="text"
                className={`w-full mt-1 px-4 py-2.5 border rounded-md focus:outline-none focus:ring-1 focus:ring-orange-500 ${
                  errors.name ? "border-red-500" : ""
                }`}
              />
              {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name.message}</span>}
            </div>

            <div>
              <label className="text-sm text-gray-600">E-mail</label>
              <input
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                type="email"
                className={`w-full mt-1 px-4 py-2.5 border rounded-md focus:outline-none focus:ring-1 focus:ring-orange-500 ${
                  errors.email ? "border-red-500" : ""
                }`}
              />
              {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
            </div>

            <div>
              <label className="text-sm text-gray-600">Phone Number</label>
              <input
                {...register("phone", { required: "Phone number is required" })}
                type="tel"
                className={`w-full mt-1 px-4 py-2.5 border rounded-md focus:outline-none focus:ring-1 focus:ring-orange-500 ${
                  errors.phone ? "border-red-500" : ""
                }`}
              />
              {errors.phone && <span className="text-red-500 text-xs mt-1">{errors.phone.message}</span>}
            </div>

            <div>
              <label className="text-sm text-gray-600">Subject</label>
              <input
                {...register("subject", { required: "Subject is required" })}
                type="text"
                className={`w-full mt-1 px-4 py-2.5 border rounded-md focus:outline-none focus:ring-1 focus:ring-orange-500 ${
                  errors.subject ? "border-red-500" : ""
                }`}
              />
              {errors.subject && <span className="text-red-500 text-xs mt-1">{errors.subject.message}</span>}
            </div>

            <div>
              <label className="text-sm text-gray-600">Message</label>
              <textarea
                {...register("message", { required: "Message is required" })}
                rows={4}
                className={`w-full mt-1 px-4 py-2.5 border rounded-md resize-none focus:outline-none focus:ring-1 focus:ring-orange-500 ${
                  errors.message ? "border-red-500" : ""
                }`}
              ></textarea>
              {errors.message && <span className="text-red-500 text-xs mt-1">{errors.message.message}</span>}
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-8 py-2.5 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[120px]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                "Submit"
              )}
            </button>
          </motion.form>
        </div>
      </motion.div>
    </motion.div>
  );
}
