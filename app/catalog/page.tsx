import { ArrowDownRight, ArrowLeft } from "lucide-react";
import { CatalogBrowser } from "../../components/catalog-browser";
import { VaccinationGuide } from "../../components/vaccination-guide";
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
        <div className="catalog-hero-row">
          <div>
            <h1>Produk</h1>
            <p className="catalog-subtitle">
              Ayam DOC, pakan unggas dari New Hope, Gold Coin &amp; Leong Hup, obat &amp; vitamin Medion, jagung, dedak, hingga pakan ternak lainnya.
            </p>
          </div>
          <a className="text-link dark-link" href="#vaksinasi">
            Artikel jadwal vaksinasi <ArrowDownRight size={17} />
          </a>
        </div>
      </section>
      <div className="page-width">
        <CatalogBrowser />
      </div>
      <VaccinationGuide />
      <SiteFooter />
    </main>
  );
}
