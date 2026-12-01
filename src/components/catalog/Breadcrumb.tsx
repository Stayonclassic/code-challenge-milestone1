import { Link } from "react-router-dom";

import type {
  Category,
  SubCategory,
  Brand,
} from "@/types/catalog";

interface BreadcrumbProps {
  category: Category | null;
  subCategory: SubCategory | null;
  brand: Brand | null;
}

export default function Breadcrumb({
  category,
  subCategory,
  brand,
}: BreadcrumbProps) {
  return (
    <nav
      className="product-breadcrumb"
      aria-label="breadcrumb"
    >
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
        <li>
          <Link
            to="/"
            className="text-catalog-muted transition-colors hover:text-catalog-ink"
          >
            All Products
          </Link>
        </li>

        {category && (
          <>
            <li aria-hidden="true" className="text-catalog-line">
              /
            </li>
            <li className="text-catalog-ink">
              {category.name}
            </li>
          </>
        )}

        {subCategory && (
          <>
            <li aria-hidden="true" className="text-catalog-line">
              /
            </li>
            <li className="text-catalog-ink">
              {subCategory.name}
            </li>
          </>
        )}

        {brand && (
          <>
            <li aria-hidden="true" className="text-catalog-line">
              /
            </li>
            <li className="font-semibold text-catalog-accent">
              {brand.name}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}
