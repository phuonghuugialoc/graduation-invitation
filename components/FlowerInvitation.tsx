"use client";

import { useState } from "react";
import Image from "next/image";
import "./FlowerInvitation.css";

interface SpecimenSticker {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  slotClass: string;
  figCode: string;
  caption: string;
}

const SPECIMEN_STICKERS: SpecimenSticker[] = [
  {
    id: "scallop",
    src: "/stickers/01-scallop-shell.png",
    alt: "Cyanotype scallop shell specimen",
    width: 180,
    height: 175,
    slotClass: "slot-shell-top",
    figCode: "FIG. 01",
    caption: "PECTEN MAXIMUS",
  },
  {
    id: "starfish",
    src: "/stickers/02-sea-starfish.png",
    alt: "Cyanotype sea starfish specimen",
    width: 190,
    height: 190,
    slotClass: "slot-star-top",
    figCode: "FIG. 02",
    caption: "ASTEROIDEA",
  },
  {
    id: "jellyfish",
    src: "/stickers/04-moon-jellyfish.png",
    alt: "Cyanotype moon jellyfish specimen",
    width: 150,
    height: 260,
    slotClass: "slot-jelly-left",
    figCode: "FIG. 04",
    caption: "AURELIA AURITA",
  },
  {
    id: "nautilus",
    src: "/stickers/05-nautilus-shell.png",
    alt: "Cyanotype nautilus shell specimen",
    width: 155,
    height: 190,
    slotClass: "slot-nautilus-right",
    figCode: "FIG. 05",
    caption: "NAUTILUS POMPILIUS",
  },
  {
    id: "coral",
    src: "/stickers/15-coral-branch.png",
    alt: "Cyanotype sea fan coral specimen",
    width: 240,
    height: 230,
    slotClass: "slot-coral-bottom",
    figCode: "FIG. 15",
    caption: "GORGONIA FLABELLUM",
  },
  {
    id: "kelp",
    src: "/stickers/03-kelp-algae.png",
    alt: "Cyanotype marine kelp algae specimen",
    width: 210,
    height: 300,
    slotClass: "slot-kelp-bottom",
    figCode: "FIG. 03",
    caption: "LAMINARIA ALGAE",
  },
];

function OceanWave() {
  return (
    <div className="wave-plate">
      <div className="wave-halo" aria-hidden="true" />
      <Image
        src="/stickers/06-ocean-wave.png"
        alt="Ocean wave"
        width={350}
        height={250}
        sizes="(max-width: 380px) 185px, (max-width: 640px) 235px, 300px"
        priority
        className="ocean-sticker wave-sticker"
      />
      <div className="wave-caption" aria-hidden="true">
        <span>FIG. 06</span>
        <span className="caption-dot" />
        <span>PELAGIC CREST · SUN PRINT</span>
      </div>
    </div>
  );
}

function Bubbles() {
  return (
    <div className="cyano-bubbles" aria-hidden="true">
      {Array.from({ length: 16 }).map((_, i) => (
        <span key={i} className={`cyano-bubble cb-${i + 1}`} />
      ))}
    </div>
  );
}

function CyanotypeAtmosphere() {
  return (
    <>
      <div className="cyano-brush-edge" aria-hidden="true" />
      <div className="sunlight" aria-hidden="true" />
      <div className="light-rays" aria-hidden="true" />
      <div className="cotton-paper-grain" aria-hidden="true" />
      <div className="plate-frame" aria-hidden="true">
        <span className="plate-mark pm-tl">+</span>
        <span className="plate-mark pm-tr">+</span>
        <span className="plate-mark pm-bl">+</span>
        <span className="plate-mark pm-br">+</span>
      </div>
    </>
  );
}

export default function FlowerInvitation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleInvitation = () => {
    setIsOpen((current) => !current);
  };

  return (
    <main
      className={`cyano-page ${isOpen ? "show-invitation" : ""}`}
      onClick={toggleInvitation}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleInvitation();
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      aria-label={isOpen ? "Đóng thiệp" : "Mở thiệp"}
    >
      {/* CYANOTYPE COVER */}
      <section className="cyano-scene" aria-hidden={isOpen}>
        <CyanotypeAtmosphere />

        {/* Cyanotype Specimen Stickers */}
        <div className="specimen-layer" aria-hidden="true">
          {SPECIMEN_STICKERS.map((sticker) => (
            <figure
              key={sticker.id}
              className={`specimen-slot ${sticker.slotClass}`}
            >
              <Image
                src={sticker.src}
                alt={sticker.alt}
                width={sticker.width}
                height={sticker.height}
                sizes="(max-width: 640px) 100px, 210px"
                className="ocean-sticker specimen-sticker"
              />
              <figcaption className="specimen-label">
                <strong>{sticker.figCode}</strong>
                <span>{sticker.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <Bubbles />

        {/* Main Composition */}
        <div className="cyano-content">
          <div className="edition">
            <span>HERBARIUM MARINUM</span>
            <span className="edition-line" />
            <span>PLATE NO. 001</span>
          </div>

          <div className="wave-frame">
            <OceanWave />
          </div>

          <div className="title-frame">
            <span className="title-small">LET THE</span>
            <h1>
              Ocean
              <br />
              Set You Free
            </h1>
            <span className="title-ornament">✳</span>
          </div>

          <div className="cyano-separator" aria-hidden="true">
            <span />
            <span>✧</span>
            <span />
          </div>

          <p className="cyano-description">A beautiful beginning awaits</p>

          <p className="cyano-quote">“Collect memories, not things.”</p>
        </div>

        {/* Footer: tách riêng để không bao giờ chồng lên nhau trên mobile */}
        <div className="cyano-footer" aria-hidden="true">
          <div className="cover-bottom">
            <span>SEA · SALT · SUNLIGHT</span>
            <span>UV EXPOSURE · EST. 2026</span>
          </div>

          <div className="cyano-hint">
            <span />
            <p>TOUCH TO DISCOVER</p>
            <span />
          </div>
        </div>
      </section>

      {/* INVITATION REVEAL */}
      <section className="cyano-invitation" aria-hidden={!isOpen}>
        <div className="cotton-paper-grain invitation-grain" aria-hidden="true" />

        {/* Pressed Cyanotype Watermark Stickers */}
        <Image
          src="/stickers/01-scallop-shell.png"
          alt=""
          width={220}
          height={215}
          sizes="(max-width: 640px) 100px, 175px"
          aria-hidden="true"
          className="invitation-watermark wm-tl"
        />
        <Image
          src="/stickers/05-nautilus-shell.png"
          alt=""
          width={200}
          height={240}
          sizes="(max-width: 640px) 100px, 170px"
          aria-hidden="true"
          className="invitation-watermark wm-br"
        />

        <div className="invitation-paper">
          <div className="invitation-border">
            <span className="corner corner-tl">✳</span>
            <span className="corner corner-tr">✳</span>
            <span className="corner corner-bl">✳</span>
            <span className="corner corner-br">✳</span>

            <Image
              src="/images/Thiep_Tot_Nghiep_Concept_Bien.png"
              alt="Thiệp mời tốt nghiệp"
              width={1900}
              height={2000}
              sizes="(max-width: 9000px) 92vw, 630px"
              priority
              className="invitation-image"
            />
          </div>

          <p className="return-hint">TOUCH ANYWHERE TO RETURN</p>
        </div>
      </section>
    </main>
  );
}