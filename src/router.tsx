import { useRoutes } from "react-router";
import { HomeRoutes } from "./features/Home/router";
import { UserRoutes } from "./features/User/router";

const appRoutes = [...HomeRoutes, ...UserRoutes];

export const AppRouter = () => {
  const element = useRoutes(appRoutes);
  return element;
};
