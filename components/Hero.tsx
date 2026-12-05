"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HERO_IMAGE } from "@/constant";
import type { Dictionary } from "@/dictionaries";
import Container from "./shared/container";

export default function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section className="pt-[26vw] pb-[10vw] lg:pt-[8vw] lg:pb-[5vw]">
      <Container className="relative">
        <motion.h1
          initial={{ y: "2vw" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-display text-balance text-center text-[8.5vw] leading-[10vw] lg:mx-auto lg:max-w-[78vw] lg:text-[4.2vw] lg:leading-[5vw] lg:tracking-[0.013vw] text-[#161616]"
        >
          {dict.title}
        </motion.h1>
        <motion.p
          initial={{ y: "1vw" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-[3vw] text-center text-[4vw] leading-[6vw] lg:mt-[1.5vw] lg:text-[1.5vw] lg:leading-[2vw] text-[#161616]"
        >
          {dict.subtitle}
        </motion.p>

        <motion.div
          initial={{ y: "3vw", scale: 0.97 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mt-[8vw] lg:mx-[4vw] lg:mt-[3vw]"
        >
          <Image
            src={HERO_IMAGE.src}
            alt={dict.imageAlt}
            width={HERO_IMAGE.width}
            height={HERO_IMAGE.height}
            priority
            fetchPriority="high"
            sizes="(min-width: 1024px) 86vw, 90vw"
            className="h-auto w-full [mask-image:linear-gradient(to_right,#000_0,#000_15.7%,transparent_15.7%,transparent_16.9%,#000_16.9%,#000_32.6%,transparent_32.6%,transparent_33.8%,#000_33.8%)]"
          />
        </motion.div>
      </Container>
    </section>
  );
}
