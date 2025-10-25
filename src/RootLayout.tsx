import { useEffect } from "react";
import { getCookie } from "./lib/utils";
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./customComponents/main/SideBar";
import { Toaster } from "@/components/ui/sonner";

export default function RootLayout() {
  const navigate = useNavigate();
  useEffect(() => {
    const token = getCookie("token");

    if (!token) {
      navigate("/login");
    }
  }, []);
  return (
    <main>
      <SidebarProvider>
        <AppSidebar />
        <SidebarTrigger />
        <main className="w-full  px-5 py-10 bg-[#ccc] rounded-2xl p-5 my-7 mx-5">
          <Outlet />
          <Toaster />
        </main>
      </SidebarProvider>
    </main>
  );
}
