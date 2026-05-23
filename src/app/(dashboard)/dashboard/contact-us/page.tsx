export const dynamic = "force-dynamic";

import { getContacts } from "@/features/admin/contact/actions/get-contacts";
import Pagination from "@/features/table/components/Pagination";
import SearchField from "@/features/table/components/SearchField"; 
import {
  Table,
  TableBody,
  TableBodyItem,
  TableHeader,
  TableHeaderItem,
  TableRow,
} from "@/features/table/components/Table";
import { TableProvider } from "@/features/table/components/TableProvider";
import Link from "next/link";

// Match exactly: 01-21-2026 ; 12:23 PM
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const d = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date).replace(/\//g, "-");
  
  const t = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  return `${d} ; ${t}`;
};

type SearchParams = {
  page?: string;
  limit?: string;
  search?: string;
  q?: string;
};

export default async function ContactListPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = await searchParams;
  const page = parseInt(query.page || "1", 10);
  const limit = parseInt(query.limit || "10", 10);
  const search = query.search || query.q || "";

  const response = await getContacts({ page, limit, search });
  
  const isSuccess = response && response.success;
  const contacts = isSuccess ? response.data : [];
  const meta = isSuccess ? response.meta : { total: 0, page: 1, limit: 10, totalPage: 1 };

  return (
    <div className="pt-6 pb-8">
      <TableProvider>
        {/* Page Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-[32px] font-semibold text-[#161616]">User List</h1>

          <div className="flex items-center gap-4">
             <SearchField placeholder="Search" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#EF8D4D] hover:bg-[#EF8D4D] border-none"> 
                  <TableHeaderItem 
                    prop="name" 
                    label="Name" 
                    sortable={false} 
                    currentSort={null} 
                    sortDirection={null}
                    className="pl-12" 
                  />
                  <TableHeaderItem 
                    prop="phone" 
                    label="Phone" 
                    sortable={false} 
                    currentSort={null} 
                    sortDirection={null} 
                  />
                  <TableHeaderItem 
                    prop="userType" 
                    label="User Type" 
                    sortable={false} 
                    currentSort={null} 
                    sortDirection={null} 
                  />
                  <TableHeaderItem 
                    prop="createdAt" 
                    label="Time Of Submission" 
                    sortable={false} 
                    currentSort={null} 
                    sortDirection={null} 
                  />
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Action</th>
                </TableRow>
              </TableHeader>

              <TableBody>
                {contacts.length === 0 ? (
                  <TableRow>
                    <TableBodyItem colSpan={5}>
                      <div className="text-center py-16 text-gray-500 font-medium">
                        {isSuccess ? "No contact requests found" : (response as any)?.message || "Failed to load contacts"}
                      </div>
                    </TableBodyItem>
                  </TableRow>
                ) : (
                  contacts.map((contact) => (
                    <TableRow key={contact.id} className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                      <TableBodyItem className="py-4 font-medium text-[#161616] pl-6">
                        {contact.name || "N/A"}
                      </TableBodyItem>
                      <TableBodyItem className="py-4 text-[#4B5563]">
                        {contact.phone || "N/A"}
                      </TableBodyItem>
                      <TableBodyItem className="py-4 text-[#4B5563]">
                        {contact.userType === "REGISTER"
                          ? "Registered"
                          : contact.userType === "NON_REGISTER"
                          ? "Not Registered"
                          : contact.userType === "EXPERT"
                          ? "Expert"
                          : contact.userType || "N/A"}
                      </TableBodyItem>
                      <TableBodyItem className="py-4 text-[#4B5563]">
                        {formatDate(contact.createdAt)}
                      </TableBodyItem>
                      <TableBodyItem className="py-4">
                        <Link
                          href={`/dashboard/contact-us/${contact.id}`}
                          className="text-[#3B82F6] hover:text-[#2563EB] underline text-sm font-medium"
                        >
                          View Details
                        </Link>
                      </TableBodyItem>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="mt-8">
            <Pagination
              totalPages={meta.totalPage}
              currentPage={meta.page}
              pageSize={meta.limit}
            />
          </div>
        </div>
      </TableProvider>
    </div>
  );
}
