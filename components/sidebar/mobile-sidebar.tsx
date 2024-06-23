import { Menu } from "lucide-react";

import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import Sidebar from "./sidebar";

// TODO: Use this logic
const MobileSidebar = () => {
  return (
    <Sheet>
      <SheetTrigger className="block md:hidden pr-4 hover:opacity-80 transition">
        <Menu />
      </SheetTrigger>

      <SheetContent side={"left"}>
        <Sidebar />
      </SheetContent>
    </Sheet>
  );
};

export default MobileSidebar;
