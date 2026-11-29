import { ArrowLeft } from "lucide-react";
import { CatalogBrowser } from "../../components/catalog-browser";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { ScrollReveal } from "../../components/scroll-reveal";

export default function CatalogPage() {
  return (
    <main className="catalog-page">
      <ScrollReveal />
      <SiteHeader active="catalog" />
      <section className="catalog-hero page-width" data-reveal>
        <a className="back-link" href="/"><ArrowLeft size={16} /> Beranda</a>
        <h1>Produk</h1>
      </section>
      <div className="page-width"><CatalogBrowser /></div>
      <SiteFooter />
    </main>
  );
}
