import type { Product } from "@/types/catalog";

interface ProductListProps {
  products: Product[];
}

const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export default function ProductList({ products }: ProductListProps) {
  return (
    <section aria-label="Product results">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-catalog-ink">
          Product list
        </h2>

        <p className="text-sm text-catalog-muted">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>
      </div>

      {products.length === 0 ? (
        <p className="border-t border-catalog-line py-8 text-sm text-catalog-muted">
          No products found.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="flex min-h-40 flex-col justify-between rounded-md border border-catalog-line bg-catalog-surface p-5 transition-colors hover:border-catalog-accent"
            >
              <div>
                <p className="text-xs text-catalog-muted">
                  Ref. {product.id}
                </p>

                <h3 className="mt-4 text-base font-medium leading-snug text-catalog-ink">
                  {product.name}
                </h3>
              </div>

              <div className="mt-6 border-t border-catalog-line pt-4">
                <p className="text-sm font-semibold tabular-nums text-catalog-accent">
                  {currencyFormatter.format(product.price)}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
