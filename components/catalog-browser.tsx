"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { productCategories, products, type ProductCategory } from "../lib/mock-data";

const filters: Array<"Semua" | ProductCategory> = ["Semua", ...productCategories];

export function CatalogBrowser() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Semua");
  const [query, setQuery] = useState("");
  const shownProducts = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("id");
    return products.filter((product) =>
      (filter === "Semua" || product.category === filter) &&
      (!normalized || `${product.name} ${product.category} ${product.format}`.toLocaleLowerCase("id").includes(normalized)),
    );
  }, [filter, query]);

  return (
    <section className="catalog-browser" aria-label="Daftar produk" data-reveal>
      <div className="catalog-controls">
        <div className="filter-list" aria-label="Filter kategori">
          {filters.map((item) => (
            <button className={filter === item ? "is-selected" : ""} type="button" key={item} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </div>
        <label className="search-field">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Cari produk</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari produk" />
          {query && <button type="button" aria-label="Hapus pencarian" onClick={() => setQuery("")}><X size={15} /></button>}
        </label>
      </div>

      {shownProducts.length ? (
        <div className="product-grid">
          {shownProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="empty-state">Produk tidak ditemukan.</p>
      )}
    </section>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <article className="product-card">
      <div className={`product-visual tone-${product.tone}`} aria-hidden="true">
        <span />
        <i />
      </div>
      <div className="product-info">
        <p>{product.category}</p>
        <h2>{product.name}</h2>
        <span>{product.format} · {product.size}</span>
      </div>
    </article>
  );
}
