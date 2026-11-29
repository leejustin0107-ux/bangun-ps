import { ArrowDownRight, ArrowUpRight, MapPin, Phone, Sparkles } from "lucide-react";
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
            <p>Pakan · Nutrisi · Kandang</p>
            <h1>Bekal untuk<br /><em>terus tumbuh.</em></h1>
            <span>Temukan kebutuhan ternak dalam pilihan yang praktis.</span>
            <div className="hero-actions">
              <a className="button button-clay" href="#products">Lihat produk <ArrowDownRight size={18} /></a>
              <a className="text-link" href="#contact">Kunjungi toko <ArrowUpRight size={17} /></a>
            </div>
          </div>
          <div className="hero-visual reveal-scale" aria-hidden="true">
            <div className="visual-arch"><span className="visual-sun" /><span className="visual-slope slope-a" /><span className="visual-slope slope-b" /></div>
            <span className="visual-tag">Bangun PS</span>
          </div>
        </div>
      </section>

      <section className="product-showcase page-width" id="products" aria-label="Produk pilihan" data-reveal>
        <div className="showcase-copy">
          <h2>Pilihan yang dekat<br />dengan kebutuhan Anda.</h2>
          <a className="text-link dark-link" href="/catalog">Lihat semua <ArrowUpRight size={17} /></a>
        </div>
        <div className="home-product-grid">
          {products.slice(0, 4).map((product) => (
            <a href="/catalog" className="home-product-card" key={product.id} data-reveal>
              <span className={`home-product-mark tone-${product.tone}`} aria-hidden="true" />
              <p>{product.category}</p>
              <h3>{product.name}</h3>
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
          <h2>Yang tepat, pada waktunya.</h2>
          <p>Bangun PS dibuat untuk menjadikan pilihan kebutuhan ternak terasa lebih sederhana.</p>
          <a className="text-link dark-link" href="/about">Lebih dekat <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="service-band" data-reveal="scale">
        <div className="page-width service-grid">
          <div className="service-card"><span className="service-icon"><Sparkles size={19} /></span><span>Pilihan ringkas</span><ArrowUpRight size={17} /></div>
          <div className="service-card"><span className="service-icon"><MapPin size={19} /></span><span>Mudah dijangkau</span><ArrowUpRight size={17} /></div>
          <div className="service-card"><span className="service-icon"><Phone size={19} /></span><span>Siap membantu</span><ArrowUpRight size={17} /></div>
        </div>
      </section>

      <Faq />

      <section className="contact-section page-width" id="contact" data-reveal>
        <div className="contact-copy">
          <h2>Datang, lihat, pilih.</h2>
          <p>{site.hours}</p>
        </div>
        <div className="location-details">
          <address>{site.address.map((line) => <span key={line}>{line}</span>)}</address>
          <a className="map-link" href={site.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={16} /> Google Maps <ArrowUpRight size={15} /></a>
        </div>
        <a className="button button-dark" href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone size={17} /> {site.phone}</a>
      </section>

      <SiteFooter />
    </main>
  );
}
