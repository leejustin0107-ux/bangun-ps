import { MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "../lib/mock-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="brand" href="/" aria-label="Bangun PS beranda">
        <img className="brand-logo-img" src="/logo.jpg" alt="Logo CV PS Bangun Jaya Lestari" />
        <strong>Bangun PS</strong>
      </a>
      <div className="footer-contact">
        <a href={site.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={15} /> {site.address[0]}</a>
        <a href={site.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone size={15} /> {site.phone}</a>
      </div>
      <small>© {new Date().getFullYear()} {site.name}</small>
    </footer>
  );
}
