import { type RouteObject } from "react-router";
import MainLayout from "../../core/layout/MainLayout";
import HomeView from "./views/HomeView";

export const HomeRoutes: RouteObject[] = [
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        path: "",
        Component: HomeView,
      },
    ],
  },
];
