"use client";

import dynamic from "next/dynamic";

const CatalogApp = dynamic(
  () => import("@/components/catalog/CatalogApp"),
  {
    ssr: false,
    loading: () => (
      <main className="grid min-h-screen place-items-center">
        <p>Loading catalog...</p>
      </main>
    ),
  }
);

export default function Home() {
  return <CatalogApp />;
}
