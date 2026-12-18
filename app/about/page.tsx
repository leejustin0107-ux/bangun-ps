import {
  ArrowUpRight,
  Cat,
  Clock,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShieldCheck,
  Wheat,
} from "lucide-react";
import { BrandLogo } from "../../components/brand-logos";
import { ScrollReveal } from "../../components/scroll-reveal";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { brandPartners, site } from "../../lib/mock-data";

const storePillars = [
  {
    num: "01",
    icon: Package,
    title: "Pakan Pabrikan",
    body: "New Hope, Gold Coin, dan Leong Hup untuk unggas & ternak, karungan maupun eceran.",
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Obat & Vitamin",
    body: "Rangkaian vitamin harian, pemacu telur, dan antibiotik resmi Medion.",
  },
  {
    num: "03",
    icon: Wheat,
    title: "Bahan & Pakan Lain",
    body: "Jagung bulat, giling, menir, dedak jagung, serta pakan ikan, burung, dan lembu.",
  },
  {
    num: "04",
    icon: Cat,
    title: "Kebutuhan Kucing",
    body: "Pakan kering berbagai merek, pakan basah Lumina, dan pasir kucing bentonite.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <ScrollReveal />
      <SiteHeader active="about" />

      <section className="about-hero page-width" data-reveal>
        <h1>
          Toko pakan &amp; sapronak
          <br />
          di <em>Kisaran.</em>
        </h1>
      </section>

      <section className="about-intro page-width" data-reveal>
        <div className="about-art">
          <img
            src="/store-front.jpg"
            alt="Toko Bangun PS di Jl. Diponegoro No. 292F, Kisaran"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="about-story">
          <p className="about-kicker">Visi &amp; Misi</p>
          <p>
            Menjadi mitra terpercaya bagi para peternak dengan menyediakan
            produk dan solusi peternakan berkualitas untuk mendukung usaha
            peternakan yang maju, produktif, dan berkelanjutan.
          </p>

          <dl className="about-facts">
            <div>
              <dt>Lokasi</dt>
              <dd>Jl. Diponegoro No. 292F, Kisaran Kota</dd>
            </div>
            <div>
              <dt>Jam Buka</dt>
              <dd>{site.hours}</dd>
            </div>
            <div>
              <dt>Pembelian</dt>
              <dd>Karungan (50 kg) &amp; Eceran</dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        className="about-pillars page-width"
        aria-labelledby="about-pillars-heading"
        data-reveal
      >
        <div className="about-section-head">
          <div>
            <p className="about-kicker">Lini Produk &amp; Layanan</p>
            <h2 id="about-pillars-heading">Yang tersedia di toko.</h2>
          </div>
          <a className="text-link dark-link" href="/catalog">
            Buka katalog produk <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="pillar-grid">
          {storePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article className="pillar-card" key={pillar.num}>
                <div className="pillar-top">
                  <span className="pillar-num">{pillar.num}</span>
                  <span className="pillar-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="about-brands page-width"
        aria-labelledby="about-brands-heading"
        data-reveal
      >
        <div className="about-brands-head">
          <p className="about-kicker">Merek Mitra</p>
          <h2 id="about-brands-heading">Pabrikan resmi yang kami sediakan.</h2>
        </div>
        <div className="about-brands-grid">
          {brandPartners.map((partner) => (
            <a className="about-brand-tile" href="/catalog" key={partner.id}>
              <BrandLogo brand={partner.id} className="brand-logo-svg" />
              <span>{partner.role}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="about-visit page-width" data-reveal>
        <div className="about-visit-info">
          <p className="about-kicker">Kunjungi Langsung</p>
          <h2>Datang ke toko atau tanya stok lebih dulu.</h2>
          <div className="about-visit-meta">
            <div>
              <MapPin size={17} aria-hidden="true" />
              <address>
                {site.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </div>
            <div>
              <Clock size={17} aria-hidden="true" />
              <span>{site.hours}</span>
            </div>
          </div>
        </div>

        <div className="about-visit-actions">
          <a
            className="button button-clay"
            href={site.whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} /> Chat WhatsApp
          </a>
          <a
            className="text-link"
            href={site.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={16} /> Buka di Google Maps <ArrowUpRight size={15} />
          </a>
          <a
            className="text-link"
            href={`tel:${site.phone.replace(/\s/g, "")}`}
          >
            <Phone size={15} /> {site.phone}
          </a>
        </div>
      </section>

      <section className="about-tagline page-width" aria-label="Tagline Bangun PS" data-reveal>
        <span className="tagline-badge">30+ Years of Trust</span>
        <h2>
          Tumbuh Bersama Peternak,
          <br />
          Melayani dengan Kepercayaan.
        </h2>
        <p>
          Lebih dari 30 tahun menjadi bagian dari perjalanan dan perkembangan
          usaha peternakan.
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
