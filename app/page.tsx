import { ArrowDownRight, ArrowUpRight, MapPin, MessageCircle, Package, Phone, ShieldCheck } from "lucide-react";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { Faq } from "../components/faq";
import { ScrollReveal } from "../components/scroll-reveal";
import { products, site } from "../lib/mock-data";

export default function Home() {
  return (
    <main>
      <ScrollReveal />
      <section className="hero-shell">
        <div className="hero-grid" aria-hidden="true" />
        <SiteHeader active="home" />
        <div className="hero-content page-width">
          <div className="hero-copy reveal-up">
            <p>Poultry Shop · Kisaran, Asahan</p>
            <h1>Bekal untuk<br /><em>terus tumbuh.</em></h1>
            <span>Pakan pabrikan resmi, bibit DOC, obat &amp; vitamin Medion, hingga bahan baku jagung dan dedak dalam satu tempat.</span>
            <div className="hero-actions">
              <a className="button button-clay" href="/catalog">Lihat katalog <ArrowDownRight size={18} /></a>
              <a className="text-link" href={site.whatsappUrl} target="_blank" rel="noreferrer">Chat WhatsApp <ArrowUpRight size={17} /></a>
            </div>
          </div>
          <div className="hero-visual reveal-scale">
            <div className="visual-arch">
              <img
                src="/store-front.jpg"
                alt="Tampak depan toko Bangun PS di Jl. Diponegoro No. 292F, Kisaran"
                loading="eager"
                decoding="async"
              />
            </div>
            <span className="visual-tag">Bangun PS · No. 292F</span>
          </div>
        </div>
      </section>

      <section className="product-showcase page-width" id="products" aria-label="Produk unggulan" data-reveal>
        <div className="showcase-copy">
          <h2>Stok harian<br />untuk kandang.</h2>
          <a className="text-link dark-link" href="/catalog">Lihat semua produk <ArrowUpRight size={17} /></a>
        </div>
        <div className="home-product-grid">
          {["ayam-doc", "new-hope-b11k", "medion-vita-chick", "jagung-bulat"]
            .map((id) => products.find((item) => item.id === id))
            .filter((item): item is NonNullable<typeof item> => Boolean(item))
            .map((product) => (
              <a href="/catalog" className="home-product-card" key={product.id} data-reveal>
                <span className={`home-product-mark tone-${product.tone}`} aria-hidden="true" />
                <p>{product.brand ?? product.category}</p>
                <h3>{product.code ? `${product.code} ${product.name}` : product.name}</h3>
                <small>{product.format} · {product.size}</small>
              </a>
            ))}
        </div>
      </section>

      <section className="journey-section page-width" data-reveal>
        <div className="journey-visual" aria-hidden="true">
          <span className="journey-disc disc-a" />
          <span className="journey-disc disc-b" />
          <span className="journey-line" />
        </div>
        <div className="journey-copy">
          <h2>Dari bibit hingga masa panen.</h2>
          <p>Baik untuk skala rumahan maupun peternakan aktif di Kisaran, kami menyediakan pakan New Hope, Gold Coin, Leong Hup, serta panduan pemakaian obat Medion.</p>
          <a className="text-link dark-link" href="/about">Kenali toko kami <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="service-band" data-reveal="scale">
        <div className="page-width service-grid">
          <a className="service-card" href="/catalog"><span className="service-icon"><Package size={19} /></span><span>Eceran &amp; karungan</span><ArrowUpRight size={17} /></a>
          <a className="service-card" href="/catalog#vaksinasi"><span className="service-icon"><ShieldCheck size={19} /></span><span>Panduan vaksinasi</span><ArrowUpRight size={17} /></a>
          <a className="service-card" href={site.whatsappUrl} target="_blank" rel="noreferrer"><span className="service-icon"><MessageCircle size={19} /></span><span>Tanya stok via WA</span><ArrowUpRight size={17} /></a>
        </div>
      </section>

      <Faq />

      <section className="contact-section page-width" id="contact" data-reveal>
        <div className="contact-copy">
          <h2>Mampir ke toko.</h2>
          <p>{site.hours}</p>
        </div>
        <div className="location-details">
          <address>{site.address.map((line) => <span key={line}>{line}</span>)}</address>
          <a className="map-link" href={site.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} /> Buka di Google Maps <ArrowUpRight size={15} /></a>
        </div>
        <div className="contact-actions">
          <a className="button button-dark" href={site.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
          <a className="text-link dark-link" href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone size={15} /> {site.phone}</a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
