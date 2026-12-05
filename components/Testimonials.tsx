"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { FaPlay } from "react-icons/fa6";
import { TESTIMONIAL_VIDEOS } from "@/constant";
import type { Dictionary } from "@/dictionaries";
import Container from "./shared/container";

type Video = (typeof TESTIMONIAL_VIDEOS)[number];

function VideoCard({
  video,
  n,
  dict,
}: {
  video: Video;
  n: number;
  dict: Dictionary["testimonials"];
}) {
  const [playing, setPlaying] = useState(false);
  const label = dict.play.replace("{n}", String(n));

  return (
    <div className="@container">
      <div className="rounded-[3.5cqw] bg-[#f4f4f4] p-[5cqw] text-[#161616]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[3cqw] bg-[#161616]">
          <Image
            src={video.poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 768px) 44vw, 90vw"
            className="scale-125 object-cover blur-2xl"
          />
          {playing ? (
            <video
              src={video.src}
              poster={video.poster}
              controls
              autoPlay
              playsInline
              aria-label={label}
              className="absolute inset-0 h-full w-full object-contain"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={label}
              className="absolute inset-0 cursor-pointer"
            >
              <Image
                src={video.poster}
                alt=""
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 44vw, 90vw"
                className="object-contain"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  whileHover={{ scale: 1.1 }}
                  className="flex h-[18cqw] w-[18cqw] items-center justify-center rounded-full bg-[#b4532a] text-white shadow-[0_2cqw_6cqw_rgba(0,0,0,0.3)]"
                >
                  <FaPlay className="ml-[1cqw] h-[6.5cqw] w-[6.5cqw]" />
                </motion.span>
              </span>
            </button>
          )}
        </div>
        <p className="font-heading mt-[5cqw] text-[5cqw] leading-[7cqw]">
          {dict.guest.replace("{n}", String(n))}
        </p>
      </div>
    </div>
  );
}

export default function Testimonials({
  dict,
}: {
  dict: Dictionary["testimonials"];
}) {
  return (
    <section id="testimonials" className="py-[12vw] lg:py-[5vw]">
      <Container>
        <h2 className="font-display text-center text-[8vw] leading-[10vw] text-[#161616] lg:text-[3.2vw] lg:leading-[4vw]">
          {dict.title}
        </h2>
        <p className="mx-auto mt-[3vw] text-center text-[3.8vw] leading-[5.6vw] text-[#161616] lg:mt-[1vw] lg:max-w-[45vw] lg:text-[1.3vw] lg:leading-[1.9vw]">
          {dict.description}
        </p>
        <div className="mt-[8vw] grid grid-cols-1 gap-[4vw] md:grid-cols-2 md:gap-[2vw] lg:mt-[3vw] lg:grid-cols-4 lg:gap-[1.05vw]">
          {TESTIMONIAL_VIDEOS.map((video, i) => (
            <motion.div
              key={video.src}
              initial={{ opacity: 0, y: "3vw" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
            >
              <VideoCard video={video} n={i + 1} dict={dict} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
