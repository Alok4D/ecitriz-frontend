import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableHeader,
  TableHeaderItem,
  TableRow,
  TableBodyItem,
} from "@/features/table/components/Table";

export function UserTableSkeleton() {
  return (
    <div className="space-y-4">
      {/* Header Skeleton */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <Skeleton className="h-10 w-48" />
        <div className="flex items-center gap-4">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-64 rounded-full" />
        </div>
      </div>

      <div className="space-y-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHeaderItem label="User Name" prop="name" currentSort="" sortDirection="asc" />
              <TableHeaderItem label="Email" prop="email" currentSort="" sortDirection="asc" />
              <TableHeaderItem label="Role" prop="role" currentSort="" sortDirection="asc" />
              <TableHeaderItem label="Status" prop="status" currentSort="" sortDirection="asc" />
              <TableHeaderItem label="Joined Date" prop="createdAt" currentSort="" sortDirection="asc" />
              <th className="p-4 text-white">Action</th>
            </TableRow>
          </TableHeader>

          <TableBody>
            {Array.from({ length: 10 }).map((_, i) => (
              <TableRow key={i}>
                <TableBodyItem><Skeleton className="h-4 w-32" /></TableBodyItem>
                <TableBodyItem><Skeleton className="h-4 w-48" /></TableBodyItem>
                <TableBodyItem><Skeleton className="h-5 w-20 rounded-full" /></TableBodyItem>
                <TableBodyItem><Skeleton className="h-5 w-16 rounded-full" /></TableBodyItem>
                <TableBodyItem><Skeleton className="h-4 w-24" /></TableBodyItem>
                <TableBodyItem><Skeleton className="h-8 w-24 rounded-md" /></TableBodyItem>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex justify-center mt-6">
          <Skeleton className="h-10 w-96" />
        </div>
      </div>
    </div>
  );
}
