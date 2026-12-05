"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Dictionary } from "@/dictionaries";
import Container from "./shared/container";

export default function FAQ({
  terms,
  faq,
}: {
  terms: Dictionary["terms"];
  faq: Dictionary["faq"];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-[12vw] lg:py-[5vw]">
      <Container className="grid grid-cols-1 gap-[12vw] lg:grid-cols-2 lg:gap-[4vw]">
        <motion.div
          initial={{ opacity: 0, y: "3vw" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-[#161616]"
        >
          <h2 className="font-heading text-[6vw] leading-[8vw] lg:text-[1.9vw] lg:leading-[2.6vw]">
            {terms.title}
          </h2>
          <div className="mt-[4vw] h-px bg-[#161616]/30 lg:mt-[1.5vw]" />
          <p className="mt-[5vw] text-[3.8vw] leading-[6vw] lg:mt-[2vw] lg:text-[1.05vw] lg:leading-[1.8vw]">
            {terms.intro}
          </p>
          <ul className="mt-[4vw] list-disc space-y-[2.5vw] pl-[6vw] text-[3.8vw] leading-[6vw] lg:mt-[1.5vw] lg:space-y-[0.8vw] lg:pl-[2vw] lg:text-[1.05vw] lg:leading-[1.7vw]">
            {terms.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: "3vw" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="text-[#161616]"
        >
          <h2 className="font-heading text-[6vw] leading-[8vw] lg:text-[1.9vw] lg:leading-[2.6vw]">
            {faq.title}
          </h2>
          <div className="mt-[4vw] h-px bg-[#161616]/30 lg:mt-[1.5vw]" />
          <div className="mt-[3vw] lg:mt-[1vw]">
            {faq.items.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.question} className="border-b border-[#161616]/30">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-[4vw] py-[5vw] text-left lg:gap-[2vw] lg:py-[1.5vw]"
                  >
                    <span className="font-heading text-[4.2vw] leading-[6vw] lg:text-[1.25vw] lg:leading-[1.8vw]">
                      {f.question}
                    </span>
                    <motion.svg
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-[5vw] w-[5vw] shrink-0 lg:h-[1.3vw] lg:w-[1.3vw]"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </motion.svg>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p
                          className={clsx(
                            "pb-[5vw] text-[3.8vw] leading-[6vw]",
                            "lg:pb-[1.5vw] lg:text-[1.05vw] lg:leading-[1.8vw]",
                          )}
                        >
                          {f.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
