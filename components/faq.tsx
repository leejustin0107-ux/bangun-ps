"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "../lib/mock-data";

export function Faq() {
  const [openId, setOpenId] = useState(faqs[0].id);

  return (
    <section className="faq-section page-width" aria-label="Pertanyaan umum" data-reveal>
      <div className="faq-heading"><h2>Pertanyaan umum.</h2></div>
      <div className="faq-list">
        {faqs.map((faq) => {
          const isOpen = faq.id === openId;
          return (
            <article className={isOpen ? "faq-item is-open" : "faq-item"} key={faq.id}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`answer-${faq.id}`} onClick={() => setOpenId(isOpen ? "" : faq.id)}>
                  <span>{faq.question}</span>
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </button>
              </h3>
              <div className="faq-answer" id={`answer-${faq.id}`} hidden={!isOpen}><p>{faq.answer}</p></div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
