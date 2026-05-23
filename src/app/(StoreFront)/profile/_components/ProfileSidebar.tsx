"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { User, FolderKanban, Settings, LogOut, DollarSign, LayoutDashboard } from "lucide-react";
import { useGetMeUserQuery } from "@/lib/feature/Auth/authApi"; // adjust if needed
import { Button } from "@/components/ui/button";

type Role = "USER" | "TRAINER" | "ADMIN";

type SidebarItem = {
  label: string;
  href: string;
  icon: any;
  roles: Role[];
  group: "ROLE" | "COMMON";
};

const items: SidebarItem[] = [
  // USER
  { label: "Your Instructor", href: "/profile/instructor", icon: User, roles: ["USER"], group: "ROLE" },
  { label: "All Projects", href: "/profile/all", icon: FolderKanban, roles: ["USER"], group: "ROLE" },
  { label: "Subscription", href: "/profile/subscription", icon: DollarSign, roles: ["USER"], group: "ROLE" },

  // TRAINER
  { label: "Your Trainee", href: "/profile/trainee", icon: User, roles: ["TRAINER"], group: "ROLE" },
  { label: "Submitted Projects", href: "/profile/submitted", icon: FolderKanban, roles: ["TRAINER"], group: "ROLE" },

  // ADMIN
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ["ADMIN"], group: "ROLE" },

  // Common
  { label: "Settings", href: "/profile/settings", icon: Settings, roles: ["USER", "TRAINER", "ADMIN"], group: "COMMON" },
];

function roleBadge(role: Role) {
  if (role === "ADMIN") return "ADMIN";
  if (role === "TRAINER") return "TRAINER";
  return "USER";
}

function RoleBadge({ role }: { role: Role }) {
  const text = roleBadge(role);

  return (
    <Badge
      className={cn(
        "rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide",
        role === "ADMIN" && "bg-purple-100 text-purple-700 hover:bg-purple-100",
        role === "TRAINER" && "bg-blue-100 text-blue-700 hover:bg-blue-100",
        role === "USER" && "bg-orange-100 text-orange-700 hover:bg-orange-100"
      )}
    >
      {text}
    </Badge>
  );
}

function SidebarLink({
  href,
  label,
  Icon,
  active,
}: {
  href: string;
  label: string;
  Icon: any;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
        active
          ? "bg-orange-50 text-orange-700"
          : "text-muted-foreground hover:bg-gray-50 hover:text-foreground"
      )}
    >
      {/* left active indicator */}
      <span
        className={cn(
          "absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full transition",
          active ? "bg-orange-500" : "bg-transparent group-hover:bg-gray-200"
        )}
      />

      <Icon
        className={cn(
          "h-4 w-4 transition",
          active ? "text-orange-600" : "text-muted-foreground group-hover:text-foreground"
        )}
      />

      <span className={cn("truncate", active && "font-semibold")}>{label}</span>
    </Link>
  );
}

export default function ProfileSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const hasToken =
    typeof window !== "undefined" && !!localStorage.getItem("token");

  const { data: meData, isLoading } = useGetMeUserQuery(undefined, {
    skip: !hasToken,
  });

  const me = (meData as any)?.data ?? meData;
  const role = (String(me?.role || "USER").toUpperCase() as Role) ?? "USER";

  const fullName =
    [me?.firstName, me?.lastName].filter(Boolean).join(" ") ||
    me?.name ||
    me?.email ||
    "Profile";

  const avatarUrl = me?.image || "/images/profile/default-avatar.png";

  const roleItems = items.filter((i) => i.group === "ROLE" && i.roles.includes(role));
  const commonItems = items.filter((i) => i.group === "COMMON" && i.roles.includes(role));

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <Card className="sticky top-6 border bg-white shadow-sm">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
          <div className="h-12 w-12 overflow-hidden rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatarUrl} alt="avatar" className="h-full w-full object-cover" />
          </div>

          <div className="min-w-0 flex-1">
            {isLoading ? (
              <>
                <Skeleton className="h-4 w-32" />
                <div className="mt-2">
                  <Skeleton className="h-5 w-20 rounded-full" />
                </div>
              </>
            ) : (
              <>
                <p className="truncate text-sm font-semibold text-gray-900">
                  {fullName}
                </p>
                <div className="mt-1">
                  <RoleBadge role={role} />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="mt-4">

          {/* Role items */}
          <nav className="space-y-1">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-10 w-full rounded-xl" />
                <Skeleton className="h-10 w-full rounded-xl" />
                <Skeleton className="h-10 w-full rounded-xl" />
              </div>
            ) : (
              roleItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <SidebarLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    Icon={item.icon}
                    active={active}
                  />
                );
              })
            )}
          </nav>

          {/* Common */}
          <div className="my-4">
            <Separator />
          </div>

          <nav className="space-y-1">
            {commonItems.map((item) => {
              const active = pathname === item.href;
              return (
                <SidebarLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  Icon={item.icon}
                  active={active}
                />
              );
            })}
          </nav>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                className="
      mt-4 w-full justify-start gap-3 rounded-xl
      px-3 py-2 text-sm font-normal
      text-muted-foreground
      hover:bg-red-50 hover:text-red-600
    "
              >
                <LogOut className="h-4 w-4" />
                <span>Log Out</span>
              </Button>
            </AlertDialogTrigger>

            <AlertDialogContent className="max-w-sm rounded-xl">
              <AlertDialogHeader className="items-center text-center">
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
                  <LogOut className="h-5 w-5 text-red-600" />
                </div>

                <AlertDialogTitle className="text-lg">
                  Are you sure you want to log out?
                </AlertDialogTitle>

                <AlertDialogDescription className="text-sm text-muted-foreground">
                  You will be redirected to the login page.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter className="flex gap-3 sm:justify-center">
                <AlertDialogCancel className="h-10 w-28">
                  Cancel
                </AlertDialogCancel>

                <AlertDialogAction
                  onClick={handleLogout}
                  className="h-10 w-28 bg-orange-500 hover:bg-orange-600"
                >
                  Log out
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}
