import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { ScrollReveal } from "../../components/scroll-reveal";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { site } from "../../lib/mock-data";

export default function AboutPage() {
  return (
    <main className="about-page">
      <ScrollReveal />
      <SiteHeader active="about" />
      <section className="about-hero page-width" data-reveal>
        <a className="back-link" href="/"><ArrowLeft size={16} /> Beranda</a>
        <h1>Lebih dekat<br />dengan <em>kebutuhan Anda.</em></h1>
      </section>

      <section className="about-intro page-width" data-reveal>
        <div className="about-art" aria-hidden="true">
          <span />
          <i />
        </div>
        <div>
          <p>Bangun PS adalah ruang untuk menemukan pilihan pakan, nutrisi, dan kebutuhan kandang dengan lebih mudah.</p>
          <p>Setiap bagian dirancang agar Anda dapat melihat, memilih, dan mengambil langkah berikutnya tanpa berlebihan.</p>
        </div>
      </section>

      <section className="about-values page-width" data-reveal>
        <div>Jelas</div>
        <div>Praktis</div>
        <div>Dekat</div>
      </section>

      <section className="about-location page-width" data-reveal>
        <MapPin size={20} />
        <address>{site.address.map((line) => <span key={line}>{line}</span>)}</address>
        <a className="text-link dark-link" href={site.mapsUrl} target="_blank" rel="noreferrer">Google Maps <ArrowUpRight size={17} /></a>
      </section>
      <SiteFooter />
    </main>
  );
}
