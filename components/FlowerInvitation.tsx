"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import "./FlowerInvitation.css";

interface Recipient {
  name: string;
  image: string;
}

const RECIPIENTS: Record<string, Recipient> = {
  kimyen: {
    name: "Nguyễn Thị Kim Yến",
    image: "/images/kimyen.png",
  },
  bame: {
    name: "bame",
    image: "/images/bame.png",
  },
  ngoctien: {
    name: "Đặng Thị Ngọc Tiên",
    image: "/images/ngoctien.png",
  },
  bao: {
    name: "Bảo",
    image: "/images/bao.png",
  },
  
  phuongthao: {
    name: "Phưn Thảo",
    image: "/images/phuongthao.png",
  },
  huyentran: {
    name: "Huyền Trân",
    image: "/images/huyentran.png",
  },
  nhatanh: {
    name: "Nhật Anh iu dấu",
    image: "/images/nhatanh.png",
  },
  myhanh: {
    name: "Ngũ Thị Mỹ Hạnh",
    image: "/images/myhanh.png",
  },
  hagiang: {
    name: "Phạm Hà Giang",
    image: "/images/hagiang.png",
  },
  mom: {
    name: "Nguyễn Trần Thu Thảo",
    image: "/images/mom.png",
  },
  kieukieu: {
    name: "Lê Kim Tiểu Kiều",
    image: "/images/kieukieu.png",
  },
  hanna: {
    name: "Đặng Thúy Hiền",
    image: "/images/hanna.png",
  },
tunhi: {
    name: "Hoàng Thị Tú Nhi",
    image: "/images/tunhi.png",
  },
  quynhdang: {
    name: "Đặng Diễm Quỳnh",
    image: "/images/quynhdang.png",
  },
  quangtuan: {
    name: "Quang Tuấn",
    image: "/images/quangtuan.png",
  },
  tanvo: {
    name: "Võ Thành Tấn",
    image: "/images/tanvo.png",
  },
};
interface SpecimenSticker {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  slotClass: string;
  
}

const SPECIMEN_STICKERS: SpecimenSticker[] = [
  {
    id: "scallop",
    src: "/stickers/01-scallop-shell.png",
    alt: "Cyanotype scallop shell specimen",
    width: 180,
    height: 175,
    slotClass: "slot-shell-top",
  
  },
  {
    id: "starfish",
    src: "/stickers/02-sea-starfish.png",
    alt: "Cyanotype sea starfish specimen",
    width: 190,
    height: 190,
    slotClass: "slot-star-top",

  },
  {
    id: "jellyfish",
    src: "/stickers/04-moon-jellyfish.png",
    alt: "Cyanotype moon jellyfish specimen",
    width: 150,
    height: 260,
    slotClass: "slot-jelly-left",

  },
  {
    id: "nautilus",
    src: "/stickers/05-nautilus-shell.png",
    alt: "Cyanotype nautilus shell specimen",
    width: 155,
    height: 190,
    slotClass: "slot-nautilus-right",

  },
  {
    id: "coral",
    src: "/stickers/15-coral-branch.png",
    alt: "Cyanotype sea fan coral specimen",
    width: 240,
    height: 230,
    slotClass: "slot-coral-bottom",
  },
  {
    id: "kelp",
    src: "/stickers/03-kelp-algae.png",
    alt: "Cyanotype marine kelp algae specimen",
    width: 210,
    height: 300,
    slotClass: "slot-kelp-bottom",
    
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
        <span></span>
        <span className="caption-dot" />
        <span></span>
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
  const [recipient, setRecipient] = useState<Recipient | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (id && RECIPIENTS[id]) {
      setRecipient(RECIPIENTS[id]);
    }
  }, []);

  // Không tìm thấy ID thì không hiển thị nhầm thiệp
  if (!recipient) {
    return (
      <main className="cyano-page">
        <div className="cyano-content">
          <h1>Invitation not found</h1>
          <p>Link thiệp không hợp lệ hoặc chưa được cung cấp.</p>
        </div>
      </main>
    );
  }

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
            </figure>
          ))}
        </div>

        <Bubbles />

        {/* Main Composition */}
        <div className="cyano-content">
          <div className="edition fs-6">
            <span>Tui đợi ngừi tới nheeee</span>
          </div>

          <div className="wave-frame">
            <OceanWave />
          </div>

          <div className="title-frame">
            <span className="title-small">YOU`RE INVITED</span>
            <h1>
              Graduation Day 
              <br />
               2027
            </h1>
          </div>

          <div className="cyano-separator" aria-hidden="true">
            <span />
            <span>✧</span>
            <span />
          </div>
        </div>

        {/* Footer: tách riêng để không bao giờ chồng lên nhau trên mobile */}
        <div className="cyano-footer" aria-hidden="true">
          <div className="cover-bottom">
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
           <Image
            src={recipient.image}
            alt={`Thiệp mời tốt nghiệp dành cho ${recipient.name}`}
            width={1900}
            height={2000}
            sizes="92vw"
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