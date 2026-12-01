import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import type {
  Category,
  SubCategory,
  Brand,
} from "@/types/catalog";

interface FilterPanelProps {
  categories: Category[];
  subCategories: SubCategory[];
  brands: Brand[];
  selectedCategory: Category | null;
  selectedSubCategory: SubCategory | null;
  selectedBrand: Brand | null;
}

export default function FilterPanel({
  categories,
  subCategories,
  brands,
  selectedCategory,
  selectedSubCategory,
  selectedBrand,
}: FilterPanelProps) {
  const navigate = useNavigate();
  const location = useLocation();

  function updateFilter(
    name: "category" | "subcategory" | "brand",
    value: string
  ) {
    const params = new URLSearchParams(location.search);

    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }

    // Clear dependent filters when a parent changes.
    if (name === "category") {
      params.delete("subcategory");
      params.delete("brand");
    }

    if (name === "subcategory") {
      params.delete("brand");
    }

    const query = params.toString();

    navigate({
      pathname: location.pathname,
      search: query ? `?${query}` : "",
    });
  }

  function resetFilters() {
    navigate({
      pathname: location.pathname,
    });
  }

  return (
    <section
      aria-labelledby="filter-heading"
      className="border-y border-catalog-line py-5"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2
          id="filter-heading"
          className="text-base font-semibold text-catalog-ink"
        >
          Filter products
        </h2>

        <button
          type="button"
          onClick={resetFilters}
          className="text-sm text-catalog-accent underline-offset-4 transition-colors hover:text-catalog-accent-hover hover:underline"
        >
          Reset filter
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label
            htmlFor="category"
            className="mb-2 block text-xs font-medium uppercase tracking-wide text-catalog-muted"
          >
            Main category
          </label>

          <select
            id="category"
            name="category"
            value={selectedCategory?.id ?? ""}
            onChange={(event) =>
              updateFilter("category", event.target.value)
            }
            className="h-11 w-full rounded-md border border-catalog-line bg-catalog-surface px-3 text-sm text-catalog-ink outline-none transition-colors focus:border-catalog-accent focus:ring-2 focus:ring-catalog-accent/20"
          >
            <option value="">All categories</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="subcategory"
            className="mb-2 block text-xs font-medium uppercase tracking-wide text-catalog-muted"
          >
            Sub-category
          </label>

          <select
            id="subcategory"
            name="subcategory"
            value={selectedSubCategory?.id ?? ""}
            disabled={!selectedCategory}
            onChange={(event) =>
              updateFilter("subcategory", event.target.value)
            }
            className="h-11 w-full rounded-md border border-catalog-line bg-catalog-surface px-3 text-sm text-catalog-ink outline-none transition-colors focus:border-catalog-accent focus:ring-2 focus:ring-catalog-accent/20 disabled:cursor-not-allowed disabled:bg-catalog-disabled disabled:text-catalog-muted"
          >
            <option value="">All sub-categories</option>

            {subCategories.map((subcategory) => (
              <option key={subcategory.id} value={subcategory.id}>
                {subcategory.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="brand"
            className="mb-2 block text-xs font-medium uppercase tracking-wide text-catalog-muted"
          >
            Brand
          </label>

          <select
            id="brand"
            name="brand"
            value={selectedBrand?.id ?? ""}
            disabled={!selectedSubCategory}
            onChange={(event) =>
              updateFilter("brand", event.target.value)
            }
            className="h-11 w-full rounded-md border border-catalog-line bg-catalog-surface px-3 text-sm text-catalog-ink outline-none transition-colors focus:border-catalog-accent focus:ring-2 focus:ring-catalog-accent/20 disabled:cursor-not-allowed disabled:bg-catalog-disabled disabled:text-catalog-muted"
          >
            <option value="">All brands</option>

            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
