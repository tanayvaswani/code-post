"use client";

import { useState } from "react";
import { LucideIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/lib/utils";

export type SidebarItemProps = {
  icon: LucideIcon;
  label: string;
  href: string;
};

const SidebarItem = ({ icon: Icon, label, href }: SidebarItemProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const isActive =
    (pathname === "/" && href === "/") ||
    pathname === href ||
    pathname?.startsWith(`${href}/`);

  const [showChildItems, setShowChildItems] = useState(isActive ? true : false);

  const onClick = () => {
    if (showChildItems) {
      router.push(href);
    } else {
      setShowChildItems(!showChildItems);
      router.push(href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "flex items-center justify-center gap-x-1 pl-2 text-zinc-400 text-sm font-[500] transition-all hover:text-zinc-200 hover:bg-zinc-600/20 rounded-full h-full",
          isActive && "text-primary hover:text-primary text-blue-400"
        )}
      >
        <div className="flex items-center w-full gap-x-2 py-4 px-3">
          <Icon size={22} />

          {label}
        </div>

        <div
          className={cn(
            "ml-auto opacity-0 border-2 border-primary h-full transition-all rounded-r-md",
            isActive && "opacity-100"
          )}
        />
      </button>
    </>
  );
};

export default SidebarItem;
