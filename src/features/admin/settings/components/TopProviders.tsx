import { getAdmins, AdminUserData } from "../actions/get-admins";
import Pagination from "@/features/table/components/Pagination";
import { AdminRoleDropdown } from "./AdminRoleDropdown";

type SearchParams = {
  page?: string;
  limit?: string;
};

export default async function AdminList({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = await searchParams;
  const page = parseInt(query.page || "1", 10);
  const limit = parseInt(query.limit || "10", 10);

  const response = await getAdmins({ page, limit });

  const isSuccess = response && response.success && "data" in response;
  const admins = isSuccess ? response.data : [];
  const meta = isSuccess ? response.meta : { total: 0, page: 1, limit: 10, totalPage: 1 };

  return (
    <div className="pt-12">
      <div className="">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-gray-900">Admin List</h1>
        </div>

        {/* Table */}
        <div className="">
          {/* Table Header */}
          <div className="grid grid-cols-3 bg-[#73B7FF] text-white px-6 py-3 rounded-t-xl">
            <div className="font-medium">User Name</div>
            <div className="font-medium">Email</div>
            <div className="font-medium">Role</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-200 border-x border-b border-gray-100 rounded-b-xl overflow-visible relative min-h-[300px]">
            {!isSuccess || admins.length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-500">
                {isSuccess ? "No admins found" : (response as any).message || "Failed to load admins"}
              </div>
            ) : (
              admins.map((admin: AdminUserData) => (
                <div
                  key={admin.id}
                  className="grid grid-cols-3 px-6 py-4 items-center hover:bg-gray-50"
                >
                  <div className="text-gray-900 flex items-center gap-3">
                    {admin.image && (
                      <img 
                        src={admin.image} 
                        alt="" 
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    )}
                    <span>{admin.firstName} {admin.lastName}</span>
                  </div>
                  <div className="text-gray-900">{admin.email}</div>
                  <div>
                    <AdminRoleDropdown userId={admin.id} currentRole={admin.role} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-6">
          <Pagination
            totalPages={meta.totalPage}
            currentPage={meta.page}
            pageSize={meta.limit}
          />
        </div>
      </div>
    </div>
  );
}
