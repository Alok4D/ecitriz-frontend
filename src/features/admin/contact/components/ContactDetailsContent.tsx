import Link from "next/link";
import { ContactMessage } from "../actions/get-contacts";
import { X } from "lucide-react";

interface ContactInfoProps {
  contact: ContactMessage;
}

export default function ContactDetailsContent({ contact }: ContactInfoProps) {
  const isExpert = contact.userType === "EXPERT";
  const isRegistered = contact.userType === "REGISTER";
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date).replace(",", " ;").replace(/\//g, "-");
  };

  const displayUserType = (type: string) => {
    if (type === "REGISTER") return "Registered";
    if (type === "NON_REGISTER") return "Not registered";
    if (type === "EXPERT") return "Expert";
    return type;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-full">
     <div className="flex justify-between items-start">
       <div className="mb-6">
        <h1 className="text-3xl font-semibold text-[#161616]">
          {isExpert ? "Expert Details" : "Contact Us Details"}
        </h1>
        <p className="text-gray-500 mt-1">
          {isExpert ? "See The full Info On A User" : "See The full Info of a contact us request"}
        </p>
      </div>

      <div className="border rounded-full p-2">
       
        <Link href="/dashboard/contact-us"> <X color="red" className="w-6 h-6" /></Link>
      </div>
     </div>

      <div className="border-t border-[#99A6B8] mt-8 pt-8 space-y-6">
        {/* Name */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
          <span className="text-[#161616] font-medium w-40 shrink-0">Name:</span>
          <span className="text-gray-700">{contact.name || "N/A"}</span>
        </div>

        {/* Email */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
          <span className="text-[#161616] font-medium w-40 shrink-0">Email:</span>
          <span className="text-gray-700">{contact.email || "N/A"}</span>
        </div>

        {/* Phone */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
          <span className="text-[#161616] font-medium w-40 shrink-0">Phone:</span>
          <span className="text-gray-700">{contact.phone || "N/A"}</span>
        </div>

        {/* Subject */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
          <span className="text-[#161616] font-medium w-40 shrink-0">Subject:</span>
          <span className="text-gray-700">{contact.subject || "N/A"}</span>
        </div>

        {/* Message */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-12">
          <span className="text-[#161616] font-medium w-40 shrink-0">Message:</span>
          <div className="border border-gray-200 rounded-xl p-4 text-gray-700 max-w-xl bg-gray-50 flex-1 min-h-[100px]">
            {contact.message || "No message provided."}
          </div>
        </div>

        {/* Submission Time */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
          <span className="text-[#161616] font-medium w-40 shrink-0">Submission time:</span>
          <span className="text-gray-700">{formatDate(contact.createdAt)}</span>
        </div>

        {/* User Type */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12">
          <span className="text-[#161616] font-medium w-40 shrink-0">User type:</span>
          <span className="text-gray-700">{displayUserType(contact.userType)}</span>
        </div>

        {/* Expert specific or Registered specific section */}
        {(isExpert || isRegistered) && contact.userId && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-12 pt-4">
            <span className="text-[#161616] font-medium w-40 shrink-0">User profile:</span>
            <Link 
              href={`/dashboard/user-management/${contact.userId}`}
              className="px-6 py-2.5 bg-[#F86502] text-white rounded-lg hover:bg-[#EF8D4D] transition-colors font-medium text-sm text-center sm:text-left"
            >
              Click To View Profile
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
