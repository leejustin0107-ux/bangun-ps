import { ArrowDownRight, ArrowUpRight, Cat, MapPin, MessageCircle, Package, Phone, ShieldCheck, Wheat } from "lucide-react";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { Faq } from "../components/faq";
import { ScrollReveal } from "../components/scroll-reveal";
import { site } from "../lib/mock-data";

const homeCategories = [
  {
    id: "pakan-unggas",
    num: "01",
    icon: Package,
    accent: "clay" as const,
    title: "Pakan Unggas & Ternak",
    meta: "New Hope, Gold Coin, Leong Hup · 50 kg / eceran",
    href: "/catalog?category=Pakan%20Unggas",
  },
  {
    id: "obat-vitamin",
    num: "02",
    icon: ShieldCheck,
    accent: "sage" as const,
    title: "Obat & Vitamin",
    meta: "Vitamin harian, pemacu telur & antibiotik Medion",
    href: "/catalog?category=Obat%20%26%20Vitamin",
  },
  {
    id: "bahan-pakan",
    num: "03",
    icon: Wheat,
    accent: "sage" as const,
    title: "Bahan Pakan",
    meta: "Jagung bulat, giling, menir & dedak jagung",
    href: "/catalog?category=Bahan%20Pakan",
  },
  {
    id: "kucing",
    num: "04",
    icon: Cat,
    accent: "clay" as const,
    title: "Kebutuhan Kucing",
    meta: "Pakan kering, pakan basah Lumina & pasir kucing",
    href: "/catalog?category=Kucing",
  },
];

export default function Home() {
  return (
    <main>
      <ScrollReveal />
      <SiteHeader active="home" />
      <section className="hero-shell">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content page-width">
          <div className="hero-copy reveal-up">
            <h1>Bekal untuk<br /><em>terus tumbuh.</em></h1>
            <span>Pakan pabrikan resmi, bibit DOC, obat dan vitamin hewan ternak, hingga bahan baku jagung dan pakan hewan peliharaan dalam satu tempat.</span>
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
          <h2>Keperluan harian<br />untuk kandang.</h2>
          <a className="text-link dark-link" href="/catalog">Lihat semua produk <ArrowUpRight size={17} /></a>
        </div>
        <div className="home-product-grid">
          {homeCategories.map((item) => {
            const Icon = item.icon;
            return (
              <a
                href={item.href}
                className={`home-product-card accent-${item.accent}`}
                key={item.id}
              >
                <span className="home-card-arc" aria-hidden="true" />
                <div className="home-card-top">
                  <span className="home-card-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <span className="home-card-num">{item.num}</span>
                  <ArrowUpRight className="home-card-arrow" size={16} aria-hidden="true" />
                </div>
                <h3>{item.title}</h3>
                <small>{item.meta}</small>
              </a>
            );
          })}
        </div>
      </section>

      <section className="journey-section page-width" data-reveal>
        <div className="journey-visual journey-split">
          <figure className="journey-panel">
            <img
              src="/Chicken 1.jpeg"
              alt="Bibit anak ayam DOC"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className="journey-panel">
            <img
              src="/Chicken 2.jpeg"
              alt="Ayam broiler dewasa siap panen"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
        <div className="journey-copy">
          <h2>Dari bibit hingga masa panen.</h2>
          <p>Baik untuk skala rumahan maupun peternakan aktif di Kisaran, kami menyediakan pakan New Hope, Gold Coin, Leong Hup, serta panduan pemakaian obat Medion.</p>
          <a className="text-link dark-link" href="/about">Kenali toko kami <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="trust-band" aria-label="Pengalaman dan kepercayaan" data-reveal="scale">
        <div className="page-width trust-inner">
          <div className="trust-copy">
            <p className="trust-kicker">30+ Years of Trust</p>
            <h2>Tumbuh bersama peternak, melayani dengan kepercayaan.</h2>
          </div>
          <dl className="trust-stats">
            <div>
              <dt>30+</dt>
              <dd>Tahun melayani peternak di Kisaran &amp; Asahan</dd>
            </div>
            <div>
              <dt>4</dt>
              <dd>Merek pabrikan resmi untuk pakan &amp; kesehatan</dd>
            </div>
            <div>
              <dt>6 Hari</dt>
              <dd>Buka Senin - Sabtu, 08.00 - 17.00 WIB</dd>
            </div>
          </dl>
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
