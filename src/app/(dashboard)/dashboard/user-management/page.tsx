import Pagination from "@/features/table/components/Pagination";
import {
  Table,
  TableBody,
  TableHeader,
  TableHeaderItem,
  TableRow,
  TableBodyItem,
} from "@/features/table/components/Table";
import { TableProvider } from "@/features/table/components/TableProvider";
import Link from "next/link";
import { getAllUsers, UserData } from "./_action";
import { UserFilters } from "./_components/UserFilters";
import { Badge } from "@/components/ui/badge";

// -------------------- Types --------------------
type SearchParams = {
  page?: string;
  limit?: string;
  q?: string;
  role?: string;
};

// -------------------- Table Header --------------------
const tableHeader = [
  { key: "userName", label: "User Name" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role" },
  { key: "status", label: "Status" },
  { key: "createdAt", label: "Joined Date" },
];

// -------------------- Component --------------------
export default async function UserManagementPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = await searchParams;

  const page = parseInt(query.page || "1", 10);
  const limit = parseInt(query.limit || "10", 10);
  const searchTerm = query.q || "";
  const role = query.role || "USER";

  const response = await getAllUsers({ page, limit, searchTerm, role });

  const isSuccess = !!(response && response.success && 'data' in response);
  const users = isSuccess ? (response as any).data : [];
  const meta = isSuccess ? (response as any).meta : { totalPage: 0, page: 1, limit: 10 };

  return (
    <TableProvider>
      <UserFilters />

      <div className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              {tableHeader.map((h) => (
                <TableHeaderItem
                  key={h.key}
                  prop={h.key}
                  label={h.label}
                  sortable={false}
                  currentSort=""
                  sortDirection="asc"
                />
              ))}
              <th className="p-4 text-white text-left font-medium">Action</th>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!isSuccess || users.length === 0 ? (
              <TableRow>
                <TableBodyItem colSpan={6}>
                  <div className="py-8 text-center text-gray-500">
                    {response?.success ? "No users found" : (response as any).message || "Failed to load users"}
                  </div>
                </TableBodyItem>
              </TableRow>
            ) : (
              users.map((user: UserData) => (
                <TableRow key={user.id}>
                  {/* User Name */}
                  <TableBodyItem>
                    <div className="flex items-center gap-3">
                      {user.image ? (
                        <img 
                          src={user.image} 
                          alt="" 
                          className="h-8 w-8 rounded-full object-cover"
                        />
                      ) : (
                        <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-medium text-xs">
                          {user.firstName[0]}{user.lastName[0]}
                        </div>
                      )}
                      <span>{user.firstName} {user.lastName}</span>
                    </div>
                  </TableBodyItem>

                  {/* Email */}
                  <TableBodyItem>{user.email}</TableBodyItem>

                  {/* Role */}
                  <TableBodyItem>
                    <Badge variant="outline" className="capitalize bg-blue-50 text-blue-700 border-blue-200">
                      {user.role.toLowerCase()}
                    </Badge>
                  </TableBodyItem>

                  {/* Status */}
                  <TableBodyItem>
                    <Badge 
                      variant="secondary" 
                      className={
                        user.status === "ACTIVE" 
                          ? "bg-green-50 text-green-700 border-green-200" 
                          : user.status === "BLOCKED"
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-yellow-50 text-yellow-700 border-yellow-200"
                      }
                    >
                      {user.status}
                    </Badge>
                  </TableBodyItem>

                  {/* Joined Date */}
                  <TableBodyItem>
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </TableBodyItem>

                  {/* Action */}
                  <TableBodyItem>
                    <Link
                      href={`/dashboard/user-management/${user.id}`}
                      className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary-500 text-black shadow hover:bg-primary-600 h-9 px-4"
                    >
                      View Profile
                    </Link>
                  </TableBodyItem>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <Pagination
          totalPages={meta.totalPage}
          currentPage={meta.page}
          pageSize={meta.limit}
        />
      </div>
    </TableProvider>
  );
}
