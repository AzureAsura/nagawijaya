"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa6";
import { BRAND, NAV_HREFS, WHATSAPP_NUMBER } from "@/constant";
import type { Dictionary, Locale } from "@/dictionaries";
import LangSwitcher from "./shared/lang-switcher";
import Container from "./shared/container";

export default function Footer({
  lang,
  dict,
  nav,
  areas,
  base = "",
  paths,
}: {
  lang: Locale;
  dict: Dictionary["footer"];
  nav: Dictionary["nav"];
  areas: Dictionary["areas"];
  base?: string;
  paths?: Record<Locale, string>;
}) {
  return (
    <footer className="bg-[#f4f4f4] pt-[12vw] text-[#161616] lg:pt-[5vw]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: "3vw" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid grid-cols-1 gap-[10vw] lg:grid-cols-12 lg:gap-[1.05vw]"
        >
          <div className="lg:col-span-5">
            <p className="font-display text-[8vw] leading-[10vw] lg:text-[2.8vw] lg:leading-[3.4vw]">
              {BRAND}
            </p>
            <p className="mt-[4vw] text-[3.8vw] leading-[6vw] text-[#161616]/60 lg:mt-[1.2vw] lg:max-w-[26vw] lg:text-[1.05vw] lg:leading-[1.7vw]">
              {dict.description}
            </p>
            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="mt-[6vw] inline-flex items-center gap-[2.5vw] rounded-full bg-[#161616] px-[7vw] py-[3.6vw] text-[3.8vw] leading-none text-white lg:mt-[2vw] lg:gap-[0.6vw] lg:px-[1.8vw] lg:py-[0.9vw] lg:text-[1vw]"
            >
              <FaWhatsapp className="h-[5vw] w-[5vw] lg:h-[1.3vw] lg:w-[1.3vw]" />
              {dict.chat}
            </motion.a>
          </div>

          <nav className="lg:col-span-3 lg:col-start-7">
            <p className="font-heading text-[4.2vw] leading-[6vw] lg:text-[1.1vw] lg:leading-[1.6vw]">
              {dict.explore}
            </p>
            <ul className="mt-[4vw] space-y-[3vw] lg:mt-[1.2vw] lg:space-y-[0.7vw]">
              {nav.links.map((label, i) => (
                <li key={NAV_HREFS[i]}>
                  <a
                    href={`${base}${NAV_HREFS[i]}`}
                    className="text-[3.8vw] leading-[6vw] text-[#161616]/60 transition-colors hover:text-[#b4532a] lg:text-[1.05vw] lg:leading-[1.7vw]"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`/${lang}/blog`}
                  className="text-[3.8vw] leading-[6vw] text-[#161616]/60 transition-colors hover:text-[#b4532a] lg:text-[1.05vw] lg:leading-[1.7vw]"
                >
                  {dict.blog}
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="font-heading text-[4.2vw] leading-[6vw] lg:text-[1.1vw] lg:leading-[1.6vw]">
              {dict.contact}
            </p>
            <ul className="mt-[4vw] space-y-[4vw] lg:mt-[1.2vw] lg:space-y-[1vw]">
              {dict.contactItems.map((c) => (
                <li key={c.label}>
                  <span className="block text-[3.2vw] leading-[4.5vw] text-[#161616]/60 lg:text-[0.85vw] lg:leading-[1.3vw]">
                    {c.label}
                  </span>
                  <span className="block text-[3.8vw] leading-[6vw] lg:text-[1.05vw] lg:leading-[1.7vw]">
                    {c.value}
                  </span>
                </li>
              ))}
            </ul>
            <LangSwitcher
              lang={lang}
              label={nav.language}
              paths={paths}
              className="mt-[6vw] lg:mt-[1.6vw]"
            />
          </div>
        </motion.div>

        <p className="mt-[10vw] text-[3.2vw] leading-[5vw] text-[#161616]/60 lg:mt-[3.5vw] lg:text-[0.9vw] lg:leading-[1.5vw]">
          {areas.items.map((a) => a.name).join(" · ")}
        </p>

        <div className="mt-[12vw] flex flex-col gap-[2vw] border-t border-[#161616]/20 py-[6vw] text-[3.2vw] leading-[4.5vw] text-[#161616]/60 lg:mt-[4vw] lg:flex-row lg:items-center lg:justify-between lg:py-[1.8vw] lg:text-[0.9vw] lg:leading-[1.3vw]">
          <p>{dict.copyright}</p>
          <p>{dict.madeWith}</p>
        </div>
      </Container>
    </footer>
  );
}
