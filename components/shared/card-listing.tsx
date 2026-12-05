"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa6";
import { WHATSAPP_NUMBER, type Car } from "@/constant";
import type { Dictionary } from "@/dictionaries";

export default function CardListing({
  car,
  index,
  dict,
  href,
  as: Heading = "h3",
}: {
  car: Car;
  index: number;
  dict: Dictionary["pricelist"];
  href?: string;
  as?: "h2" | "h3";
}) {
  const rupiah = (n: number) => n.toLocaleString(dict.numberLocale);
  const message = encodeURIComponent(
    dict.bookMessage.replace("{name}", car.name),
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: "3vw" }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
      className="@container"
    >
      <div className="flex flex-col items-center rounded-[3.5cqw] bg-[#f4f4f4] px-[6.6cqw] pb-[8.8cqw] pt-[6.6cqw] text-center text-[#161616]">
        <div className="relative h-[48.7cqw] w-full">
          <Image
            src={car.image}
            alt={dict.carAlt.replace("{name}", car.name)}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 768px) 44vw, 90vw"
            className="object-contain"
          />
        </div>
        <Heading className="font-heading mt-[6.6cqw] text-[5.75cqw] leading-[8cqw]">
          {href ? (
            <a href={href} className="transition-colors hover:text-[#b4532a]">
              {car.name}
            </a>
          ) : (
            car.name
          )}
        </Heading>
        <p className="mt-[2.7cqw] flex items-baseline gap-[1.3cqw]">
          <span className="text-[4.9cqw]">Rp</span>
          <span className="font-heading text-[11.5cqw] leading-[13.3cqw]">
            {rupiah(car.price)}
          </span>
          <span className="text-[4.2cqw]">{dict.perDay}</span>
        </p>
        <div className="mt-[5.3cqw] h-[0.45cqw] w-[44cqw] bg-[#161616]" />
        <ul className="mt-[5.3cqw] w-full text-[4.4cqw] leading-[7cqw]">
          {car.options.map((o) => (
            <li
              key={`${o.type}-${o.hours}`}
              className="border-b border-[#161616]/20 py-[3.5cqw]"
            >
              <span className="font-heading">{dict.options[o.type]} : </span>
              Rp {rupiah(o.price)} /{" "}
              {dict.hours.replace("{n}", String(o.hours))}
              {(o.type === "hdTour" || o.type === "fdTour") && (
                <details className="mt-[1.5cqw] text-[3.8cqw] leading-[5.6cqw]">
                  <summary className="cursor-pointer text-[#b4532a]">
                    {dict.tours[o.type].title}
                  </summary>
                  <ul className="mt-[1.5cqw] list-disc pl-[5cqw]">
                    {dict.tours[o.type].items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}
          <li className="border-b border-[#161616]/20 py-[3.5cqw]">
            <span className="font-heading">{dict.capacity} : </span>
            {car.capacity} {dict.people}
          </li>
        </ul>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[8cqw] flex items-center gap-[2.7cqw] rounded-full bg-[#161616] px-[8.8cqw] py-[4.4cqw] text-[4.9cqw] leading-none text-white transition-opacity hover:opacity-80"
        >
          <FaWhatsapp className="h-[5.75cqw] w-[5.75cqw]" />
          {dict.book}
        </a>
      </div>
    </motion.article>
  );
}
