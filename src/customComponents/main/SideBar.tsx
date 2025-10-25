import {
  CircleUserRound,
  ContactRound,
  LayoutDashboard,
  FolderKanban,
  ListChecks,
  UsersRound,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { deleteCookie } from "@/lib/utils";

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "/home",
    icon: LayoutDashboard,
  },
  {
    title: "Profile",
    url: "/profile",
    icon: CircleUserRound,
  },

  {
    title: "Users",
    url: "/users",
    icon: ContactRound,
  },
  {
    title: "Projects",
    url: "/projects",
    icon: FolderKanban,
  },
  {
    title: "Tasks",
    url: "/tasks",
    icon: ListChecks,
  },
  {
    title: "Departments",
    url: "/departments",
    icon: UsersRound,
  },
];

export function AppSidebar() {
  const navigate = useNavigate();
  function handleLogout() {
    deleteCookie("token");
    navigate("/login");
  }

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-center text-white rounded-2xl text-xl py-1 mx-3 cursor-pointer"
        >
          Logout
        </button>
      </SidebarContent>
    </Sidebar>
  );
}
