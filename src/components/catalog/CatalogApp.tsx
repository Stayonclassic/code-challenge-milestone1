"use client";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import { catalogRoutes } from "@/router/catalog-router";

// Create the router once, outside the component.
const router = createBrowserRouter(catalogRoutes);

export default function CatalogApp() {
  return <RouterProvider router={router} />;
}
