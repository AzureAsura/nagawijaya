import clsx from "clsx";
import type { Car } from "@/constant";
import { CAR_SLUGS, PRICE_LIST_SLUG } from "@/constant";
import type { Dictionary, Locale } from "@/dictionaries";
import CardListing from "./shared/card-listing";
import Container from "./shared/container";

export default function Listings({
  title,
  description,
  cars,
  id,
  dict,
  lang,
  pricesLabel,
}: {
  title: string;
  description: string;
  id?: string;
  cars: Car[];
  dict: Dictionary["pricelist"];
  lang: Locale;
  pricesLabel?: string;
}) {
  return (
    <section id={id} className="py-[12vw] lg:py-[5vw]">
      <Container>
        <h2 className="font-display text-balance text-center text-[8vw] leading-[10vw] lg:text-[3.2vw] lg:leading-[4vw] text-[#161616]">
          {title}
        </h2>
        <p className="mx-auto mt-[3vw] text-center text-[3.8vw] leading-[5.6vw] lg:mt-[1vw] lg:max-w-[45vw] lg:text-[1.3vw] lg:leading-[1.9vw] text-[#161616]">
          {description}
        </p>
        <div
          className={clsx(
            "mt-[8vw] grid grid-cols-1 gap-[4vw] md:grid-cols-2 md:gap-[2vw] lg:mt-[3vw] lg:gap-[1.05vw]",
            cars.length === 3 && "lg:grid-cols-3",
            cars.length === 4 && "lg:grid-cols-4",
            cars.length === 5 && "lg:grid-cols-6",
          )}
        >
          {cars.map((car, i) => (
            <div
              key={car.name}
              className={clsx(
                cars.length === 5 && "lg:col-span-2",
                cars.length === 5 && i === 3 && "lg:col-start-2",
              )}
            >
              <CardListing
                car={car}
                index={i}
                dict={dict}
                href={`/${lang}/${CAR_SLUGS[car.key][lang]}`}
                pricesHref={`/${lang}/${PRICE_LIST_SLUG[lang]}`}
                pricesLabel={
                  car.options.some(
                    (o) => o.type !== "automatic" && o.type !== "manual",
                  )
                    ? pricesLabel
                    : undefined
                }
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
