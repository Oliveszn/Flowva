import type { Session } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabaseClient";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import { Outlet } from "react-router-dom";

interface DashboardLayoutProps {
  children: React.ReactNode;
  session: Session;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    // <div>
    //   <h2>Welcome {session?.user?.email}</h2>

    //   <button className="bg-red-500 text-black" onClick={signOut}>
    //     Sign out
    //   </button>
    // </div>
    <SidebarProvider>
      <div className="flex h-screen w-full bg-gray-100">
        <AppSidebar />

        <div className="flex-1 flex flex-col">
          <Header />

          <main className="flex-1 overflow-y-auto px-3 py-8 space-y-8">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default DashboardLayout;
