import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { OrderPage } from "./pages/OrderPage";
import { ProductPage } from "./pages/ProductPage";
import Project from "./pages/Project";
import ProjectsSection from "./components/ProjectsSection";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ContactPage } from "./pages/ContactPage";
import { NotFound } from "./pages/NotFound";
import { TeamPage } from "./pages/TeamPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "services", Component: ServicesPage },
      { path: "order", Component: OrderPage },
      { path: "product", Component: ProductPage },
      {path: "project", Component: Project },
        { path: "projectsection", Component: ProjectsSection },
      { path: "product/:projectId", Component: ProductDetailPage },
      { path: "contact", Component: ContactPage },
      { path: "*", Component: NotFound },
      { path: "team", Component: TeamPage },
    ],
  },
]);