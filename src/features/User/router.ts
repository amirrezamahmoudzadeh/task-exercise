import type { RouteObject } from "react-router";
import MainLayout from "../../core/layout/MainLayout";
import UsersView from "./views/UsersView";
import UserDetailView from "./views/UserDetailView";

export const UserRoutes: RouteObject[] = [
  {
    path: "/users",
    Component: MainLayout,
    children: [
      { path: "", Component: UsersView },
      { path: ":uid", Component: UserDetailView },
    ],
  },
];
