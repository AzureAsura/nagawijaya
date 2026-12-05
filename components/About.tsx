"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ABOUT_IMAGE, BRAND } from "@/constant";
import type { Dictionary } from "@/dictionaries";
import Container from "./shared/container";

const reveal = {
  initial: { opacity: 0, y: "3vw" },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-5%" },
};

export default function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" className="pb-[12vw] lg:pb-[5vw]">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative h-[75vw] w-full [mask-image:linear-gradient(to_bottom,black_55%,transparent)] lg:h-[34vw]"
      >
        <Image
          src={ABOUT_IMAGE}
          alt={dict.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-[center_70%]"
        />
      </motion.div>

      <Container className="mt-[8vw] lg:mt-[5vw]">
        <motion.p
          {...reveal}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[3.8vw] leading-[6vw] text-[#161616]/60 lg:text-[1.15vw] lg:leading-[1.7vw]"
        >
          {dict.label}
        </motion.p>
        <div className="mt-[4vw] grid grid-cols-1 gap-[6vw] lg:mt-[1.5vw] lg:grid-cols-12 lg:items-start lg:gap-[1.05vw]">
          <motion.h2
            {...reveal}
            transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
            className="font-display text-balance text-[9vw] leading-[10vw] text-[#161616] lg:col-span-8 lg:text-[4vw] lg:leading-[4.6vw]"
          >
            {dict.intro} <span className="text-[#b4532a]">{BRAND}</span>,{" "}
            {dict.lead}
          </motion.h2>
          <motion.p
            {...reveal}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="text-[3.8vw] leading-[6vw] text-[#161616]/60 lg:col-span-3 lg:col-start-10 lg:pt-[0.5vw] lg:text-[1.15vw] lg:leading-[1.8vw]"
          >
            {dict.caption}
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
