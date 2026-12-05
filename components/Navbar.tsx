"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { BRAND, NAV_HREFS, PRICE_LIST_SLUG, WHATSAPP_NUMBER } from "@/constant";
import type { Dictionary, Locale } from "@/dictionaries";
import Container from "./shared/container";
import LangSwitcher from "./shared/lang-switcher";

export default function Navbar({
  lang,
  dict,
  base = "",
  paths,
}: {
  lang: Locale;
  dict: Dictionary["nav"];
  base?: string;
  paths?: Record<Locale, string>;
}) {
  const links = dict.links.map((label, i) => ({
    label,
    href: `${base}${NAV_HREFS[i]}`,
  }));
  links.push(
    { label: dict.prices, href: `/${lang}/${PRICE_LIST_SLUG[lang]}` },
    { label: "Blog", href: `/${lang}/blog` },
  );
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <motion.header
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-40 border-b border-[#161616]/10 bg-white/85 text-[#161616] backdrop-blur-md"
    >
      <Container className="flex h-[16vw] items-center justify-between lg:h-[4.8vw]">
        <a
          href={`${base}#top`}
          onClick={close}
          className="font-display text-[6vw] leading-none lg:text-[1.8vw]"
        >
          {BRAND}
        </a>

        <nav
          aria-label={dict.label}
          className="hidden items-center gap-[2.4vw] lg:flex"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[1vw] leading-none transition-colors hover:text-[#b4532a]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[3vw] lg:gap-[1.6vw]">
          <LangSwitcher lang={lang} label={dict.language} paths={paths} />
          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="hidden items-center gap-[0.6vw] rounded-full bg-[#161616] px-[1.6vw] py-[0.8vw] text-[0.95vw] leading-none text-white lg:flex"
          >
            <FaWhatsapp className="h-[1.2vw] w-[1.2vw]" />
            {dict.book}
          </motion.a>
          <button
            type="button"
            aria-label={open ? dict.closeMenu : dict.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-[10vw] w-[10vw] items-center justify-center lg:hidden"
          >
            {open ? (
              <HiXMark className="h-[7vw] w-[7vw]" />
            ) : (
              <HiBars3 className="h-[7vw] w-[7vw]" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#161616]/10 lg:hidden"
          >
            <Container className="flex flex-col py-[4vw]">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="border-b border-[#161616]/10 py-[4vw] text-[4.6vw] leading-none"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[6vw] flex items-center justify-center gap-[2.5vw] rounded-full bg-[#161616] py-[4vw] text-[4.2vw] leading-none text-white"
              >
                <FaWhatsapp className="h-[5.5vw] w-[5.5vw]" />
                {dict.book}
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
