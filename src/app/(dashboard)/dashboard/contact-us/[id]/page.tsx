import { notFound } from "next/navigation";
import { getContactById } from "@/features/admin/contact/actions/get-contact-by-id";
import ContactDetailsContent from "@/features/admin/contact/components/ContactDetailsContent";

export default async function ContactDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const response = await getContactById(id);

  if (!response || !response.success || !response.data) {
    return notFound();
  }

  return (
    <div className="min-h-screen py-6 lg:py-8">
      <ContactDetailsContent contact={response.data} />
    </div>
  );
}
