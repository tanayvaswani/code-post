import MobileSidebar from "./sidebar/mobile-sidebar";

const Navbar = () => {
  return (
    <div className="py-4 px-4 md:px-6 border-b h-full flex items-center bg-[#1F1F1F] shadow-sm">
      <MobileSidebar />
    </div>
  );
};

export default Navbar;
