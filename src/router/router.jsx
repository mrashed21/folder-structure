import MainLayout from "@/layouts/main-layout/MainLayout";
import Home from "@/modules/home/pages/Home";
import NotFound from "@/not-found/NotFound";
import { createBrowserRouter } from "react-router-dom";
import authRoutes from "./authRoutes";
import inventoryRoutes from "./inventoryRoutes";
import posRoutes from "./posRoutes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      ...authRoutes,
      ...posRoutes,
      ...inventoryRoutes,
      { path: "*", element: <NotFound /> },
    ],
  },
]);
export default router;
