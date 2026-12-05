"use client";

import { motion } from "framer-motion";
import type { Dictionary } from "@/dictionaries";
import Container from "./shared/container";

export default function Areas({ dict }: { dict: Dictionary["areas"] }) {
  return (
    <section id="areas" className="py-[12vw] lg:py-[5vw]">
      <Container>
        <h2 className="font-display text-balance text-center text-[8vw] leading-[10vw] text-[#161616] lg:text-[3.2vw] lg:leading-[4vw]">
          {dict.title}
        </h2>
        <p className="mx-auto mt-[3vw] text-center text-[3.8vw] leading-[5.6vw] text-[#161616] lg:mt-[1vw] lg:max-w-[45vw] lg:text-[1.3vw] lg:leading-[1.9vw]">
          {dict.description}
        </p>
        <ul className="mt-[8vw] grid grid-cols-1 gap-[4vw] md:grid-cols-2 md:gap-[2vw] lg:mt-[3vw] lg:grid-cols-3 lg:gap-[1.05vw]">
          {dict.items.map((a, i) => (
            <motion.li
              key={a.name}
              initial={{ opacity: 0, y: "3vw" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{
                duration: 0.7,
                delay: (i % 3) * 0.1,
                ease: "easeOut",
              }}
              className="@container"
            >
              <div className="h-full rounded-[3.5cqw] bg-[#f4f4f4] p-[7cqw] text-[#161616]">
                <h3 className="font-heading text-[6cqw] leading-[8cqw] text-[#b4532a]">
                  {a.name}
                </h3>
                <p className="mt-[3cqw] text-[4.6cqw] leading-[7cqw] text-[#161616]/70">
                  {a.text}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
