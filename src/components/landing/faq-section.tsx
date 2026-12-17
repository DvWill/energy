"use client";
import { useState, useSyncExternalStore } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { siteContent as c } from "@/content/landing-page";
import { Container } from "@/components/ui/container";
import { useAccessibleMotion } from "@/hooks/use-accessible-motion";
import {
  accordionVariants,
  instantAccordionVariants,
  microTransition,
  springTransition,
} from "@/lib/motion";

const subscribeToHydration = () => () => {};

const locations = [
  {
    id: "valparaiso",
    label: "Valparaíso de Goiás",
    name: "Loja Valparaíso de Goiás",
    address: "Etapa E, Valparaíso I, Valparaíso de Goiás - GO",
    cep: "CEP 72876-580",
    embedUrl:
      "https://www.google.com/maps?q=Etapa%20E%2C%20Valpara%C3%ADso%20I%2C%20Valpara%C3%ADso%20de%20Goi%C3%A1s%20-%20GO%2C%2072876-580&output=embed",
    mapsUrl:
      "https://www.google.com/maps?q=Etapa%20E%2C%20Valpara%C3%ADso%20I%2C%20Valpara%C3%ADso%20de%20Goi%C3%A1s%20-%20GO%2C%2072876-580",
    title: "Localização da Energy em Valparaíso de Goiás, Goiás",
  },
  {
    id: "cidade-ocidental",
    label: "Cidade Ocidental",
    name: "Loja Cidade Ocidental",
    address:
      "Super Quadra 13 - Quadra 08, Lote 18, Loja 02 - Centro, Cidade Ocidental - GO",
    cep: "CEP 72880-524",
    embedUrl:
      "https://www.google.com/maps?q=Energy%20Solu%C3%A7%C3%B5es%20-%20Energia%20Solar%2C%20Cidade%20Ocidental%20-%20GO&output=embed",
    mapsUrl:
      "https://maps.google.com/maps?ftid=0x9359857a5626ab2d:0xc79b55385a15b04c",
    title: "Localização da Energy em Cidade Ocidental, Goiás",
  },
] as const;

export function FaqSection() {
  const [active, setActive] = useState<number | null>(0);
  const [locationId, setLocationId] = useState<(typeof locations)[number]["id"]>(
    "valparaiso",
  );
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );
  const reduced = useAccessibleMotion();
  const selectedLocation = locations.find(
    (location) => location.id === locationId,
  )!;
  return (
    <section
      id="faq"
      className="section faq-location-section"
      aria-labelledby="faq-title"
    >
      <Container className="faq-location-grid">
        <div className="faq-location-copy">
          <div className="faq-location-heading motion-heading">
            <span className="faq-location-badge">
              <MapPin aria-hidden="true" />
              <span>{c.faqSection.eyebrow}</span>
            </span>
            <h2 id="faq-title">
              Aproveite o sol e comece a{" "}
              <span className="text-keyword-blue">economizar hoje!</span>
            </h2>
            <span className="line-reveal" aria-hidden="true" />
          </div>
          <div className="faq faq-location-list">
            {c.faq.map((item, i) => {
              const open = active === i;
              return (
                <div
                  className="faq-item"
                  data-state={open ? "open" : "closed"}
                  key={item.q}
                >
                  <h3>
                    <motion.button
                      id={`faq-button-${i}`}
                      aria-expanded={open}
                      aria-controls={`faq-${i}`}
                      onClick={() => setActive(open ? null : i)}
                      whileHover={reduced ? undefined : { x: 3 }}
                      transition={microTransition}
                    >
                      {item.q}
                      <motion.span
                        className="faq-icon"
                        animate={{
                          rotate: open ? 180 : 0,
                          scale: open ? 1.04 : 1,
                        }}
                        transition={
                          reduced ? { duration: 0 } : springTransition
                        }
                      >
                        <ChevronDown aria-hidden="true" />
                      </motion.span>
                    </motion.button>
                  </h3>
                  <motion.div
                    id={`faq-${i}`}
                    className="faq-answer"
                    data-motion-accordion=""
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    aria-hidden={hydrated ? !open : undefined}
                    initial={false}
                    animate={open ? "open" : "collapsed"}
                    variants={
                      reduced ? instantAccordionVariants : accordionVariants
                    }
                  >
                    <div className="faq-answer-inner">
                      <p>{item.a}</p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="faq-location-map-panel">
          <div className="faq-location-tabs" role="group" aria-label="Selecione uma unidade">
            {locations.map((location) => (
              <button
                type="button"
                key={location.id}
                className={location.id === locationId ? "is-active" : undefined}
                onClick={() => setLocationId(location.id)}
                aria-pressed={location.id === locationId}
              >
                {location.label}
              </button>
            ))}
          </div>
          <div className="faq-location-address" aria-live="polite">
            <strong>{selectedLocation.name}</strong>
            <span>{selectedLocation.address}</span>
            <span>{selectedLocation.cep}</span>
            <a
              href={selectedLocation.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir no Google Maps
            </a>
          </div>
          <div className="faq-location-map-shell">
            <iframe
              className="faq-location-map"
              src={selectedLocation.embedUrl}
              title={selectedLocation.title}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
