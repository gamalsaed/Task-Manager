import { createBrowserRouter, RouterProvider } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RootLayout from "./RootLayout.tsx";
import Dashboard from "./pages/Home.tsx";
import Profile from "./pages/Profile.tsx";
import Users from "./pages/Users.tsx";

import Projects from "./pages/Projects.tsx";
import NewProject from "./pages/NewProject.tsx";
import ProjectDetails from "./pages/ProjectDetails.tsx";

import Tasks from "./pages/Tasks.tsx";
import NewUser from "./pages/NewUser.tsx";

import Departments from "./pages/Departments.tsx";
import NewDepartment from "./pages/NewDepartment.tsx";
import DepartmentDetails from "./pages/DepartmentDetails.tsx";
import DepartmentEdit from "./pages/DepartmentEdit.tsx";

import Login from "./pages/Login.tsx";
import User from "./pages/User.tsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { path: "/home", element: <Dashboard /> },
      { path: "/profile", element: <Profile /> },
      {
        path: "users",
        children: [
          { index: true, element: <Users /> },
          { path: "new-user", element: <NewUser /> },
          { path: ":id", element: <User /> },
        ],
      },

      {
        path: "/projects",
        children: [
          { index: true, element: <Projects /> },
          { path: "new", element: <NewProject /> },
          { path: ":id", element: <ProjectDetails /> },
        ],
      },
      { path: "/tasks", element: <Tasks /> },
      {
        path: "/departments",
        children: [
          { index: true, element: <Departments /> },
          { path: "new-department", element: <NewDepartment /> },
          { path: ":id", element: <DepartmentDetails /> },
          { path: ":id/edit", element: <DepartmentEdit /> },
        ],
      },
    ],
  },
  { path: "/login", element: <Login /> },
]);

export const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
