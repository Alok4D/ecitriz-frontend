"use client";

import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

export default function ProfileMobileTopbar({ sidebar }: { sidebar: ReactNode }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <p className="text-base font-semibold">My Profile</p>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            <Menu className="h-4 w-4" />
            Menu
          </Button>
        </SheetTrigger>

        <SheetContent side="left" className="w-[300px] p-0">
          <div className="p-4">{sidebar}</div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
