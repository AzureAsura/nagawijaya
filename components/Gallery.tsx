"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FaPlay } from "react-icons/fa6";
import { GALLERY, GALLERY_CLIPS, GALLERY_CLIP_POSITIONS } from "@/constant";
import type { Dictionary } from "@/dictionaries";
import Container from "./shared/container";

const PAGE = 20;

type Item =
  | { kind: "photo"; src: string; width: number; height: number; alt: string }
  | {
      kind: "clip";
      src: string;
      poster: string;
      width: number;
      height: number;
      alt: string;
    };

function Clip({
  item,
  label,
}: {
  item: Extract<Item, { kind: "clip" }>;
  label: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        src={item.src}
        poster={item.poster}
        controls
        autoPlay
        loop
        playsInline
        aria-label={item.alt}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${label}: ${item.alt}`}
      className="absolute inset-0 cursor-pointer"
    >
      <Image
        src={item.poster}
        alt={item.alt}
        fill
        sizes="(min-width: 1024px) 19vw, (min-width: 768px) 31vw, 47vw"
        className="object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/10">
        <motion.span
          whileHover={{ scale: 1.1 }}
          className="flex h-[12vw] w-[12vw] items-center justify-center rounded-full bg-[#b4532a] text-white shadow-[0_1vw_3vw_rgba(0,0,0,0.3)] lg:h-[3.6vw] lg:w-[3.6vw]"
        >
          <FaPlay className="ml-[0.8vw] h-[4vw] w-[4vw] lg:ml-[0.25vw] lg:h-[1.2vw] lg:w-[1.2vw]" />
        </motion.span>
      </span>
    </button>
  );
}

export default function Gallery({ dict }: { dict: Dictionary["gallery"] }) {
  const [visible, setVisible] = useState(PAGE);

  const items: Item[] = GALLERY.map((p, i) => ({
    kind: "photo",
    src: p.src,
    width: p.width,
    height: p.height,
    alt: dict.alts[i],
  }));
  GALLERY_CLIPS.forEach((c, i) => {
    items.splice(GALLERY_CLIP_POSITIONS[i], 0, {
      kind: "clip",
      ...c,
      alt: dict.clipAlts[i],
    });
  });

  return (
    <section id="gallery" className="py-[12vw] lg:py-[5vw]">
      <Container>
        <h2 className="font-display text-center text-[8vw] leading-[10vw] text-[#161616] lg:text-[3.2vw] lg:leading-[4vw]">
          {dict.title}
        </h2>
        <p className="mx-auto mt-[3vw] text-center text-[3.8vw] leading-[5.6vw] text-[#161616] lg:mt-[1vw] lg:max-w-[45vw] lg:text-[1.3vw] lg:leading-[1.9vw]">
          {dict.description}
        </p>
        <div className="mt-[8vw] columns-2 gap-[3vw] md:columns-3 lg:mt-[3vw] lg:columns-5 lg:gap-[1.05vw]">
          {items.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: "3vw" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{
                duration: 0.7,
                delay: (i % 3) * 0.1,
                ease: "easeOut",
              }}
              className={
                i < visible
                  ? "mb-[3vw] break-inside-avoid overflow-hidden rounded-[2.5vw] lg:mb-[1.05vw] lg:rounded-[0.8vw]"
                  : "hidden"
              }
            >
              <div
                className="relative w-full bg-[#f4f4f4]"
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              >
                {item.kind === "photo" ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 19vw, (min-width: 768px) 31vw, 47vw"
                    className="object-cover"
                  />
                ) : (
                  <Clip item={item} label={dict.play} />
                )}
              </div>
            </motion.div>
          ))}
        </div>
        {visible < items.length && (
          <div className="mt-[8vw] flex justify-center lg:mt-[3vw]">
            <motion.button
              type="button"
              onClick={() => setVisible((v) => v + PAGE)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="cursor-pointer rounded-full bg-[#161616] px-[8vw] py-[4vw] text-[4vw] leading-none text-white lg:px-[2.4vw] lg:py-[1.1vw] lg:text-[1.1vw]"
            >
              {dict.loadMore}
            </motion.button>
          </div>
        )}
      </Container>
    </section>
  );
}
