"use client";

import { ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";
import { useState } from "react";
import {
  site,
  vaccinationPrinciples,
  vaccinationScheduleBroiler,
  vaccinationScheduleLayer,
} from "../lib/mock-data";

export function VaccinationGuide() {
  const [tab, setTab] = useState<"broiler" | "layer">("broiler");
  const rows = tab === "broiler" ? vaccinationScheduleBroiler : vaccinationScheduleLayer;

  return (
    <section
      className="vaccination-band"
      id="vaksinasi"
      aria-labelledby="vaccination-heading"
    >
      <div className="vaccination-inner page-width">
        <div className="vaccination-header">
          <div>
            <p className="vaccination-kicker">Artikel &amp; Panduan Peternak</p>
            <h2 id="vaccination-heading">
              Program Pelaksanaan Jadwal Vaksinasi Ayam
            </h2>
            <p className="vaccination-lead">
              Panduan umum jadwal vaksinasi untuk ayam broiler (pedaging) dan ayam
              petelur (layer) agar kekebalan ternak terbentuk optimal sejak awal
              pemeliharaan.
            </p>
          </div>

          <div className="vaccination-tabs" role="tablist" aria-label="Pilih jenis ayam">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "broiler"}
              className={tab === "broiler" ? "is-selected" : ""}
              onClick={() => setTab("broiler")}
            >
              Ayam Broiler (Pedaging)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "layer"}
              className={tab === "layer" ? "is-selected" : ""}
              onClick={() => setTab("layer")}
            >
              Ayam Petelur (Layer)
            </button>
          </div>
        </div>

        <div className="vaccination-sheet">
          <div className="vaccination-sheet-bar">
            <strong>
              {tab === "broiler"
                ? "Jadwal Umum Ayam Broiler (Pedaging)"
                : "Jadwal Umum Ayam Petelur (Layer)"}
            </strong>
            <span>{rows.length} tahapan vaksinasi</span>
          </div>
          <div className="vaccination-table-wrap">
            <table className="vaccination-table">
              <thead>
                <tr>
                  <th>Umur</th>
                  <th>Jenis Vaksin</th>
                  <th>Metode Aplikasi</th>
                  <th>Tujuan / Keterangan</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={`${tab}-${row.age}-${row.vaccine}`}>
                    <td className="vax-age">
                      <span>{row.age}</span>
                    </td>
                    <td className="vax-name">{row.vaccine}</td>
                    <td>{row.method}</td>
                    <td>{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="vaccination-principles">
          <div className="principles-heading">
            <span className="principles-icon" aria-hidden="true">
              <ShieldCheck size={17} />
            </span>
            <h3>Prinsip Penting Pelaksanaan Vaksinasi</h3>
          </div>
          <div className="principles-grid">
            {vaccinationPrinciples.map((item, index) => (
              <article className="principle-card" key={item.title}>
                <span>0{index + 1}</span>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="vaccination-foot">
            <p className="vaccination-disclaimer">
              Catatan: Jadwal di atas merupakan panduan umum. Program vaksinasi
              dapat disesuaikan dengan kondisi kandang, riwayat penyakit di
              wilayah setempat, dan saran tenaga kesehatan hewan.
            </p>
            <a
              className="button button-clay"
              href={site.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> Tanya vitamin pasca-vaksin{" "}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
