"use client";

import { Info, MessageCircle, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BrandLogo } from "./brand-logos";
import {
  brandPartners,
  productCategories,
  products,
  site,
  type Product,
  type ProductCategory,
} from "../lib/mock-data";

const filters: Array<"Semua" | ProductCategory> = ["Semua", ...productCategories];

function buildProductWhatsAppUrl(product: Product) {
  const label = product.code
    ? `${product.brand ? `${product.brand} ` : ""}${product.code} - ${product.name}`
    : `${product.brand ? `${product.brand} ` : ""}${product.name}`;
  const text = encodeURIComponent(
    `Halo Bangun PS, apakah stok ${label} tersedia?`,
  );
  const digits = site.phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${text}`;
}

export function CatalogBrowser() {
  const [filter, setFilter] = useState<(typeof filters)[number]>(() => {
    if (typeof window === "undefined") return "Semua";
    const param = new URLSearchParams(window.location.search).get("category");
    return param && filters.includes(param as (typeof filters)[number])
      ? (param as (typeof filters)[number])
      : "Semua";
  });
  const [query, setQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const openModal = (product: Product) => {
    setIsClosing(false);
    setActiveProduct(product);
  };

  const closeModal = () => {
    if (!activeProduct || isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      setActiveProduct(null);
      setIsClosing(false);
    }, 180);
  };

  useEffect(() => {
    if (!activeProduct) return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProduct]);

  const shownProducts = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("id");
    return products.filter((product) => {
      const matchesCategory = filter === "Semua" || product.category === filter;
      const haystack = [
        product.name,
        product.code ?? "",
        product.brand ?? "",
        product.category,
        product.format,
        product.badge ?? "",
        product.description,
      ]
        .join(" ")
        .toLocaleLowerCase("id");
      const matchesQuery = !normalized || haystack.includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [filter, query]);

  return (
    <section className="catalog-browser" aria-label="Daftar produk">
      <div className="brand-strip" aria-label="Merek mitra">
        <div className="brand-strip-head">
          <p>Merek Mitra Pakan &amp; Kesehatan</p>
        </div>
        <div className="brand-grid">
          {brandPartners.map((partner) => {
            const count = products.filter((p) => p.brandId === partner.id).length;
            const isSelected =
              query.toLocaleLowerCase("id") === partner.name.toLocaleLowerCase("id");
            return (
              <button
                type="button"
                key={partner.id}
                className={`brand-card brand-accent-${partner.id} ${
                  isSelected ? "is-highlighted" : ""
                }`}
                onClick={() => {
                  setFilter("Semua");
                  setQuery((prev) =>
                    prev.toLocaleLowerCase("id") === partner.name.toLocaleLowerCase("id")
                      ? ""
                      : partner.name,
                  );
                }}
              >
                <BrandLogo brand={partner.id} className="brand-logo-svg" />
                <span className="brand-count">{count} produk</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="catalog-controls">
        <div className="filter-list" aria-label="Filter kategori">
          {filters.map((item) => (
            <button
              className={filter === item ? "is-selected" : ""}
              type="button"
              key={item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="search-field">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Cari produk</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari produk, kode, merek..."
          />
          {query && (
            <button
              type="button"
              aria-label="Hapus pencarian"
              onClick={() => setQuery("")}
            >
              <X size={15} />
            </button>
          )}
        </label>
      </div>

      {shownProducts.length ? (
        <div className="product-grid">
          {shownProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={openModal}
            />
          ))}
        </div>
      ) : (
        <p className="empty-state">Produk tidak ditemukan.</p>
      )}

      {activeProduct && (
        <div
          className={`guide-modal-backdrop ${isClosing ? "is-closing" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          onClick={closeModal}
        >
          <div
            className={`guide-modal ${isClosing ? "is-closing" : ""}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="guide-modal-header">
              <div>
                <p className="guide-modal-kicker">
                  {activeProduct.usageGuide ? "Panduan Pemakaian" : "Detail Produk"} ·{" "}
                  {activeProduct.brand ?? activeProduct.category}
                </p>
                <h2 id="guide-modal-title">
                  {activeProduct.code
                    ? `${activeProduct.code} - ${activeProduct.name}`
                    : activeProduct.name}
                </h2>
              </div>
              <button
                type="button"
                className="guide-modal-close"
                aria-label="Tutup detail"
                onClick={closeModal}
              >
                <X size={19} />
              </button>
            </div>

            <div className="guide-modal-body">
              <div className="modal-product-preview">
                <div
                  className={`modal-thumb ${
                    activeProduct.imageFit === "contain" ? "is-contain" : "is-cover"
                  }`}
                >
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    decoding="async"
                  />
                </div>
                <div className="modal-preview-meta">
                  <span>{activeProduct.category}</span>
                  <strong>{activeProduct.format}</strong>
                  <small>{activeProduct.size}</small>
                </div>
              </div>

              {activeProduct.usageGuide ? (
                <>
                  <div className="guide-block">
                    <h3>Kegunaan</h3>
                    <p>{activeProduct.usageGuide.indication}</p>
                  </div>

                  <div className="guide-block">
                    <h3>Aturan Pakai &amp; Dosis</h3>
                    <ul>
                      {activeProduct.usageGuide.dosage.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {activeProduct.usageGuide.notes && (
                    <div className="guide-note">
                      <strong>Catatan:</strong> {activeProduct.usageGuide.notes}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="guide-block">
                    <h3>Deskripsi</h3>
                    <p>{activeProduct.description}</p>
                  </div>

                  {activeProduct.highlights && activeProduct.highlights.length > 0 && (
                    <div className="guide-block">
                      <h3>Info Produk</h3>
                      <ul>
                        {activeProduct.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}

              <div className="guide-modal-footer">
                <a
                  className="button button-dark"
                  href={buildProductWhatsAppUrl(activeProduct)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} /> Tanya stok via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ProductCard({
  product,
  onSelect,
}: {
  product: Product;
  onSelect: (product: Product) => void;
}) {
  const isContain = product.imageFit === "contain";

  return (
    <article
      className="product-card is-clickable"
      onClick={() => onSelect(product)}
    >
      <div
        className={`product-visual ${isContain ? "is-contain" : "is-cover"}`}
      >
        <img
          src={product.image}
          alt={
            product.code
              ? `${product.brand ?? ""} ${product.code} ${product.name}`.trim()
              : product.name
          }
          loading="lazy"
          decoding="async"
        />
        {product.code && <strong className="product-code-stamp">{product.code}</strong>}
        {product.badge && <em className="product-badge">{product.badge}</em>}
      </div>
      <div className="product-info">
        <div className="product-meta-row">
          <p>{product.category}</p>
          {product.brand && <small className="product-brand-pill">{product.brand}</small>}
        </div>
        <h2>
          {product.code ? `${product.code} - ${product.name}` : product.name}
        </h2>
        <div className="product-footer">
          <button
            type="button"
            className="guide-trigger"
            onClick={(event) => {
              event.stopPropagation();
              onSelect(product);
            }}
          >
            <Info size={13} aria-hidden="true" /> Lihat detail
          </button>
        </div>
      </div>
    </article>
  );
}
