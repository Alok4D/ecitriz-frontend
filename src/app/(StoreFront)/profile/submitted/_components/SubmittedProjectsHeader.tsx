"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Search } from "lucide-react";

export default function SubmittedProjectsHeader() {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Title */}
      <h1 className="text-2xl font-semibold text-orange-600 sm:text-3xl">
        New Submitted Projects (20)
      </h1>

      {/* Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
        {/* Filter pill + dropdown */}
        <div className="flex items-center gap-2">
          <Button className="h-9 rounded-md bg-orange-500 px-4 text-sm font-medium hover:bg-orange-600">
            New Projects
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="h-9 w-10 rounded-md border-orange-200 px-0 hover:bg-orange-50"
              >
                <ChevronDown className="h-4 w-4 text-orange-600" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem>New Projects</DropdownMenuItem>
              <DropdownMenuItem>All Projects</DropdownMenuItem>
              <DropdownMenuItem>Reviewed</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-[260px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search"
            className="h-9 rounded-md bg-white pl-9"
          />
        </div>
      </div>
    </div>
  );
}
