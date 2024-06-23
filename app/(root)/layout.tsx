import Navbar from "@/components/navbar";
import Sidebar from "@/components/sidebar/sidebar";

const FeedLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-full md:max-w-screen-2xl md:mx-auto">
      <div className="h-[54px] md:hidden fixed inset-y-0 w-full z-50">
        <Navbar />
      </div>

      <div className="px-4 md:px-16 lg:px-24">
        <div className="hidden md:flex h-full w-56 flex-col fixed inset-y-0 z-50">
          <Sidebar />
        </div>

        <div className="pt-[60px] md:pl-56 h-full">
          <div className="px-2 md:px-6">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default FeedLayout;
