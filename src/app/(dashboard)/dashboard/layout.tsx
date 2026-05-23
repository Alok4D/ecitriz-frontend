import SidebarProvider from "@/features/admin/dashboard/components/SidebarProvider";
import {
  DashboardContainer,
  DashboardHeader,
  DashboardSidebar,
} from "@/features/admin/dashboard/components";
import {
  DashboardHeaderContainer,
  DashboardMainContainer,
  DashboardSidebarContainer,
} from "@/features/admin/dashboard/components/DashboardContainer";
import DashboardNavigation from "@/features/admin/dashboard/components/DashboardNavigation";
import {
  BadgePercent,
  Contact,
  HeartMinus,
  LucideUser,
  PanelsLeftBottom,
  Settings,
} from "lucide-react";
import { Suspense } from "react";

const navItems = [
  {
    href: "/dashboard",
    name: "Overview",
    icon: <PanelsLeftBottom />,
    children: [],
  },
  {
    href: "/dashboard/user-management",
    name: "User Management",
    icon: <LucideUser />,
    children: [],
  },
  {
    href: "/dashboard/expert-management",
    name: "Expert Management",
    icon: <HeartMinus />,
    children: [],
  },

  {
    href: "/dashboard/subscription-plan",
    name: "Subscription plan",
    icon: <BadgePercent />,
    children: [],
  },
  {
    href: "/dashboard/contact-us",
    name: "Contact Us",
    icon: <Contact />,
    children: [],
  },

  {
    href: "/dashboard/settings",
    name: "Settings",
    icon: <Settings />,
    children: [],
  },
];

export default function DashboardLayout({ children }: React.PropsWithChildren) {
  return (
    <SidebarProvider>
      <DashboardContainer>
        <DashboardSidebarContainer>
          <DashboardSidebar>
            <DashboardNavigation items={navItems} />
          </DashboardSidebar>
        </DashboardSidebarContainer>
        <DashboardHeaderContainer>
          <DashboardHeader />
        </DashboardHeaderContainer>
        <DashboardMainContainer>
          <Suspense fallback={<div>Loading...</div>}>
            <div className="p-4">{children}</div>
          </Suspense>
        </DashboardMainContainer>
      </DashboardContainer>
    </SidebarProvider>
  );
}
