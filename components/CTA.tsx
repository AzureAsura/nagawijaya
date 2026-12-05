"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import { CTA_IMAGE, WHATSAPP_NUMBER } from "@/constant";
import type { Dictionary } from "@/dictionaries";
import Container from "./shared/container";

export default function CTA({ content }: { content: Dictionary["cta"] }) {
  return (
    <section id="cta" className="pb-[12vw] pt-[6vw] lg:pb-[5vw] lg:pt-[3vw]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: "3vw" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative flex h-[120vw] items-center justify-center overflow-hidden rounded-[3vw] lg:h-[40vw] lg:rounded-[1.2vw]"
        >
          <Image
            src={CTA_IMAGE}
            alt={content.imageAlt}
            fill
            sizes="94vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative flex flex-col items-center px-[6vw] text-center text-white lg:px-0">
            <h2 className="font-display max-w-[80vw] text-[9vw] leading-[10.5vw] lg:max-w-[48vw] lg:text-[4.2vw] lg:leading-[4.8vw]">
              {content.title}
            </h2>
            <p className="mt-[5vw] max-w-[80vw] text-[4vw] leading-[6.2vw] text-white/85 lg:mt-[1.5vw] lg:max-w-[34vw] lg:text-[1.2vw] lg:leading-[1.8vw]">
              {content.description}
            </p>
            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(content.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="mt-[8vw] flex items-center gap-[2.5vw] rounded-full bg-white px-[8vw] py-[4vw] text-[4.2vw] leading-none text-[#161616] lg:mt-[2.5vw] lg:gap-[0.7vw] lg:px-[2.4vw] lg:py-[1.2vw] lg:text-[1.2vw]"
            >
              <FaWhatsapp className="h-[5.5vw] w-[5.5vw] text-[#25d366] lg:h-[1.5vw] lg:w-[1.5vw]" />
              {content.button}
            </motion.a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
