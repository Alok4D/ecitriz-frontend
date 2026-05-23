import Pagination from "@/features/table/components/Pagination";
import SearchField from "@/features/table/components/SearchField";
import {
  Table,
  TableBody,
  TableHeader,
  TableHeaderItem,
  TableRow,
  TableBodyItem,
} from "@/features/table/components/Table";
import { TableProvider } from "@/features/table/components/TableProvider";
import { cn } from "@/lib/utils";

import { getSuspendedUsers, SuspendedUserData } from "../actions/get-suspended-users";
import { SuspensionAction } from "./SuspensionAction";

// -------------------- Types --------------------
type SearchParams = {
  page?: string;
  limit?: string;
  q?: string;
};

// -------------------- Table Header --------------------
const tableHeader = [
  { key: "userName", label: "User Name", sortable: false },
  { key: "email", label: "Email", sortable: false },
  { key: "suspensionDate", label: "Suspension Date", sortable: false },
  { key: "action", label: "Action", sortable: false },
];

// -------------------- Component --------------------
export default async function Suspended({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = await searchParams;

  const page = parseInt(query.page || "1", 10);
  const limit = parseInt(query.limit || "10", 10);
  const q = query.q || "";

  const response = await getSuspendedUsers({ page, limit, searchTerm: q });

  const isSuccess = response.success && 'data' in response;
  const suspendedUsers = isSuccess ? response.data.data : [];
  const meta = isSuccess ? response.data.meta : { totalPage: 0, page: 1, limit: 10 };

  return (
    <TableProvider>
      <div className="space-y-4 overflow-x-hidden">
        {/* Search */}
        <div className="flex items-center justify-start lg:justify-end print:hidden">
          <SearchField
            placeholder="Search users..."
            initialValue={q}
          />
        </div>

        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow>
              {tableHeader.map(({ key, label }) => (
                <TableHeaderItem
                  key={key}
                  label={label}
                  prop={key}
                  sortable={false}
                  currentSort=""
                  sortDirection="asc"
                />
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {suspendedUsers.length === 0 ? (
              <TableRow>
                <TableBodyItem colSpan={4}>
                  <div className="py-8 text-center text-gray-500">
                    {response.success ? "No suspended users found" : (response as any).message || "Failed to load suspended users"}
                  </div>
                </TableBodyItem>
              </TableRow>
            ) : (
              suspendedUsers.map((user: SuspendedUserData) => (
                <TableRow key={user.id}>
                  {/* User Name */}
                  <TableBodyItem>
                    {user.firstName} {user.lastName}
                  </TableBodyItem>

                  {/* Email */}
                  <TableBodyItem>{user.email}</TableBodyItem>

                  {/* Suspension Date */}
                  <TableBodyItem>
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </TableBodyItem>

                  {/* Action */}
                  <TableBodyItem>
                    <SuspensionAction 
                      userId={user.id} 
                      userName={`${user.firstName} ${user.lastName}`} 
                    />
                  </TableBodyItem>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        <Pagination
          totalPages={meta.totalPage}
          currentPage={meta.page}
          pageSize={meta.limit}
        />
      </div>
    </TableProvider>
  );
}
