import { MapPin, Phone } from "lucide-react";
import { site } from "../lib/mock-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="brand" href="/" aria-label="Bangun PS beranda">
        <span className="brand-mark">BP</span>
        <strong>Bangun PS</strong>
      </a>
      <div className="footer-contact">
        <a href={site.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={15} /> {site.address[0]}</a>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone size={15} /> {site.phone}</a>
      </div>
      <small>© {new Date().getFullYear()} {site.name}</small>
    </footer>
  );
}
