"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { GALLERY } from "@/constant";
import type { Dictionary } from "@/dictionaries";
import Container from "./shared/container";

const PAGE = 20;

function shuffledOrder(length: number, seed: number) {
  const order = Array.from({ length }, (_, i) => i);
  let state = seed;
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

const ORDER = shuffledOrder(GALLERY.length, 20261205);

export default function Gallery({ dict }: { dict: Dictionary["gallery"] }) {
  const [visible, setVisible] = useState(PAGE);

  const items = ORDER.map((i) => ({
    ...GALLERY[i],
    alt: dict.alts[i],
  }));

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
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 19vw, (min-width: 768px) 31vw, 47vw"
                  className="object-cover"
                />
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
