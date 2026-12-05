"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa6";
import { WHATSAPP_NUMBER } from "@/constant";
import type { Dictionary } from "@/dictionaries";

export default function WhatsappFloat({
  dict,
}: {
  dict: Dictionary["whatsapp"];
}) {
  const message = encodeURIComponent(dict.message);

  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.label}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
      className="fixed bottom-[5vw] right-[5vw] z-50 flex h-[15vw] w-[15vw] items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_1vw_4vw_rgba(0,0,0,0.25)] lg:bottom-[2vw] lg:right-[2vw] lg:h-[4.5vw] lg:w-[4.5vw] lg:shadow-[0_0.4vw_1.5vw_rgba(0,0,0,0.25)]"
    >
      <motion.span
        aria-hidden
        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        className="absolute inset-0 rounded-full bg-[#25d366]"
      />
      <FaWhatsapp className="relative h-[8vw] w-[8vw] lg:h-[2.4vw] lg:w-[2.4vw]" />
    </motion.a>
  );
}
