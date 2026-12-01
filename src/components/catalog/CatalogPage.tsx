import { useLoaderData } from "react-router-dom";

import Breadcrumb from "@/components/catalog/Breadcrumb";
import FilterPanel from "@/components/catalog/FilterPanel";
import ProductList from "@/components/catalog/ProductList";

import type { CatalogLoaderData } from "@/types/catalog";

export default function CatalogPage() {
  const catalog = useLoaderData() as CatalogLoaderData;

  const {
    categories,
    subCategories,
    brands,
    products,
    selectedCategory,
    selectedSubCategory,
    selectedBrand,
  } = catalog;

  return (
    <main className="min-h-screen bg-catalog-page text-catalog-ink">
      <header className="border-b border-catalog-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <span className="text-sm font-semibold tracking-wide">
            PRODUCT CATALOG
          </span>

          <span className="text-xs text-catalog-muted">
            Product collection
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-7">
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-catalog-muted">
            Catalog
          </p>

          <h1 className="text-3xl font-semibold tracking-tight">
            Products
          </h1>
        </div>

        <FilterPanel
          categories={categories}
          subCategories={subCategories}
          brands={brands}
          selectedCategory={selectedCategory}
          selectedSubCategory={selectedSubCategory}
          selectedBrand={selectedBrand}
        />

        <div className="my-7 border-b border-catalog-line pb-4">
          <Breadcrumb
            category={selectedCategory}
            subCategory={selectedSubCategory}
            brand={selectedBrand}
          />
        </div>

        <ProductList products={products} />
      </div>
    </main>
  );
}
