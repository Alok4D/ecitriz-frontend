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
import { SortDirection } from "@/features/table/types/table.type";
import Link from "next/link";

export const dynamic = "force-dynamic";

/* ================= TYPES ================= */

type Subscriber = {
  id: string;
  userName: string;
  email: string;
  subscription: "Free" | "Pro" | "Slandered";
  totalProject: number;
  trainerName: string;
};

type Meta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

type SearchParams = {
  page?: string;
  limit?: string;
  sort?: string;
  q?: string;
};

type TableHeaderConfig = {
  key: keyof Subscriber;
  label: string;
  sortable?: boolean;
};

/* ================= DATA (FROM IMAGE) ================= */

const DUMMY_SUBSCRIBERS: Subscriber[] = [
  {
    id: "1",
    userName: "Seema Badaya",
    email: "null@gmail.com",
    subscription: "Pro",
    totalProject: 0,
    trainerName: "-----",
  },
  {
    id: "2",
    userName: "Al Muntakim",
    email: "null@gmail.com",
    subscription: "Slandered",
    totalProject: 1,
    trainerName: "Annie",
  },
  {
    id: "3",
    userName: "Seema Badaya",
    email: "null@gmail.com",
    subscription: "Slandered",
    totalProject: 2,
    trainerName: "Annie",
  },
  {
    id: "4",
    userName: "Al Muntakim",
    email: "null@gmail.com",
    subscription: "Free",
    totalProject: 0,
    trainerName: "-----",
  },
  {
    id: "5",
    userName: "Seema Badaya",
    email: "null@gmail.com",
    subscription: "Slandered",
    totalProject: 3,
    trainerName: "Annie",
  },
  {
    id: "6",
    userName: "Seema Badaya",
    email: "null@gmail.com",
    subscription: "Pro",
    totalProject: 0,
    trainerName: "-----",
  },
  {
    id: "7",
    userName: "Al Muntakim",
    email: "null@gmail.com",
    subscription: "Free",
    totalProject: 4,
    trainerName: "-----",
  },
  {
    id: "8",
    userName: "Seema Badaya",
    email: "null@gmail.com",
    subscription: "Pro",
    totalProject: 0,
    trainerName: "Annie",
  },
];

/* ================= TABLE HEADER ================= */

const tableHeader: TableHeaderConfig[] = [
  { key: "userName", label: "User Name", sortable: true },
  { key: "email", label: "E mail" },
  { key: "subscription", label: "Subscription", sortable: true },
  { key: "totalProject", label: "Total Project", sortable: true },
  { key: "trainerName", label: "Trainer Name" },
];

/* ================= HELPERS ================= */

function filterData(data: Subscriber[], query: SearchParams) {
  if (!query.q) return data;
  const q = query.q.toLowerCase();

  return data.filter(
    (item) =>
      item.userName.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q)
  );
}

function sortData(
  data: Subscriber[],
  sortField: string,
  sortDirection: string
) {
  if (!sortField || !sortDirection) return data;

  return [...data].sort((a, b) => {
    const aVal = a[sortField as keyof Subscriber];
    const bVal = b[sortField as keyof Subscriber];

    let result = 0;
    if (typeof aVal === "number" && typeof bVal === "number") {
      result = aVal - bVal;
    } else {
      result = String(aVal).localeCompare(String(bVal));
    }

    return sortDirection === "asc" ? result : -result;
  });
}

function paginate(data: Subscriber[], page: number, limit: number) {
  const start = (page - 1) * limit;
  return data.slice(start, start + limit);
}

function calculateMeta(total: number, page: number, limit: number): Meta {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}

/* ================= PAGE ================= */

const ActivityPage = ({ searchParams }: { searchParams: SearchParams }) => {
  const query = searchParams || {};

  const page = parseInt(query?.page || "1", 10);
  const limit = parseInt(query?.limit || "10", 10);
  const [sortField = "", sortDirection = ""] = (query?.sort || "").split(":");

  const filtered = filterData(DUMMY_SUBSCRIBERS, query);
  const sorted = sortData(filtered, sortField, sortDirection);
  const paginated = paginate(sorted, page, limit);
  const meta = calculateMeta(filtered.length, page, limit);

  return (
    <TableProvider>
      <div className="space-y-4 overflow-x-hidden">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium py-3">
            Recent Subscribers
          </h2>
          <SearchField
            placeholder="Search users..."
            initialValue={query.q || ""}
          />
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              {tableHeader.map(({ key, label, sortable = true }) => (
                <TableHeaderItem
                  key={key}
                  prop={key}
                  label={label}
                  sortable={sortable}
                  currentSort={sortField}
                  sortDirection={sortDirection as SortDirection}
                />
              ))}
              <th className="p-4 text-white">Action</th>
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginated.map((item) => (
              <TableRow key={item.id}>
                <TableBodyItem>{item.userName}</TableBodyItem>
                <TableBodyItem>{item.email}</TableBodyItem>
                <TableBodyItem>{item.subscription}</TableBodyItem>
                <TableBodyItem>{item.totalProject}</TableBodyItem>
                <TableBodyItem>{item.trainerName}</TableBodyItem>
                <TableBodyItem>
                  <Link
                    href={`/dashboard/overview/${item.id}`}
                    className="text-primary-500 hover:underline text-sm"
                  >
                    View Profile
                  </Link>
                </TableBodyItem>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Pagination
          totalPages={meta.totalPages}
          currentPage={meta.page}
          pageSize={meta.limit}
        />
      </div>
    </TableProvider>
  );
};

export default ActivityPage;
