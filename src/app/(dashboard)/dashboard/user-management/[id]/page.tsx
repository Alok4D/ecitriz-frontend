import { getUserById } from "../_action";
import { UserDetailsContent } from "./_components/UserDetailsContent";
import { notFound } from "next/navigation";

export default async function UserDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const response = await getUserById(id);
  const isSuccess = response.success && "data" in response;

  if (!isSuccess) {
    if ((response as any).statusCode === 404) {
      notFound();
    }
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">Error Loading User</h2>
        <p className="text-gray-600">{(response as any).message || "Something went wrong"}</p>
      </div>
    );
  }

  return <UserDetailsContent user={response.data} />;
}
