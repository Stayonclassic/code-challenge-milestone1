import {
  redirect,
  type LoaderFunctionArgs,
  type RouteObject,
} from "react-router-dom";

import { catalogData } from "@/data/catalog-data";
import type { CatalogLoaderData } from "@/types/catalog";
import CatalogPage from "@/components/catalog/CatalogPage";

export async function catalogLoader({
  request,
}: LoaderFunctionArgs): Promise<CatalogLoaderData> {
  const url = new URL(request.url);
  const params = url.searchParams;

  const categoryId = params.get("category");
  const subCategoryId = params.get("subcategory");
  const brandId = params.get("brand");

  // Validate selected filters and their relationships.
  const selectedCategory =
    catalogData.categories.find(
      (category) => category.id === categoryId
    ) ?? null;

  const selectedSubCategory = selectedCategory
    ? catalogData.subCategories.find(
        (subcategory) =>
          subcategory.id === subCategoryId &&
          subcategory.categoryId === selectedCategory.id
      ) ?? null
    : null;

  const selectedBrand = selectedSubCategory
    ? catalogData.brands.find(
        (brand) =>
          brand.id === brandId &&
          brand.subCategoryId === selectedSubCategory.id
      ) ?? null
    : null;

  // Keep only valid filter parameters in the URL.
  const normalizedParams = new URLSearchParams();

  if (selectedCategory) {
    normalizedParams.set("category", selectedCategory.id);
  }

  if (selectedSubCategory) {
    normalizedParams.set("subcategory", selectedSubCategory.id);
  }

  if (selectedBrand) {
    normalizedParams.set("brand", selectedBrand.id);
  }

  if (params.toString() !== normalizedParams.toString()) {
    const query = normalizedParams.toString();

    throw redirect(
      query ? `${url.pathname}?${query}` : url.pathname
    );
  }

  // Load available subcategories and brands.
  const subCategories = selectedCategory
    ? catalogData.subCategories.filter(
        (subcategory) =>
          subcategory.categoryId === selectedCategory.id
      )
    : [];

  const brands = selectedSubCategory
    ? catalogData.brands.filter(
        (brand) =>
          brand.subCategoryId === selectedSubCategory.id
      )
    : [];

  // Filter products according to the selected hierarchy.
  const products = catalogData.products.filter((product) => {
    if (!selectedCategory) {
      return true;
    }

    const brand = catalogData.brands.find(
      (item) => item.id === product.brandId
    );

    if (!brand) {
      return false;
    }

    const subCategory = catalogData.subCategories.find(
      (item) => item.id === brand.subCategoryId
    );

    if (!subCategory || subCategory.categoryId !== selectedCategory.id) {
      return false;
    }

    if (
      selectedSubCategory &&
      subCategory.id !== selectedSubCategory.id
    ) {
      return false;
    }

    if (selectedBrand && brand.id !== selectedBrand.id) {
      return false;
    }

    return true;
  });

  return {
    categories: catalogData.categories,
    subCategories,
    brands,
    products,
    selectedCategory,
    selectedSubCategory,
    selectedBrand,
  };
}

export const catalogRoutes: RouteObject[] = [
  {
    path: "/",
    loader: catalogLoader,
    element: <CatalogPage />,
  },
];
