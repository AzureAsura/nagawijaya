import clsx from "clsx";
import { PRICE_TABLE, WITH_DRIVER_CARS } from "@/constant";
import type { Dictionary } from "@/dictionaries";

export default function PriceTable({ dict }: { dict: Dictionary }) {
  const t = dict.prices.table;
  const rupiah = (n: number) =>
    `Rp ${n.toLocaleString(dict.pricelist.numberLocale)}`;
  const priceOf = (key: "innova" | "hiace") =>
    rupiah(WITH_DRIVER_CARS.find((c) => c.key === key)!.price);
  const note = t.note
    .replace("{innova}", priceOf("innova"))
    .replace("{hiace}", priceOf("hiace"));

  return (
    <div>
      <div>
        <table className="w-full border-collapse border border-[#161616]/60 text-left">
          <thead>
            <tr className="bg-[#b4532a] text-[3.4vw] leading-[5vw] text-white lg:text-[0.95vw] lg:leading-[1.4vw]">
              <th
                scope="col"
                className="border border-[#161616]/60 w-[9vw] px-[2.5vw] py-[3vw] text-center font-heading font-normal lg:w-[4vw] lg:px-[1vw] lg:py-[0.9vw]"
              >
                {t.colNo}
              </th>
              <th
                scope="col"
                className="border border-[#161616]/60 px-[2.5vw] py-[3vw] font-heading font-normal lg:px-[1vw] lg:py-[0.9vw]"
              >
                {t.colDescription}
              </th>
              <th
                scope="col"
                className="border border-[#161616]/60 px-[2.5vw] py-[3vw] text-right font-heading font-normal lg:px-[1vw] lg:py-[0.9vw]"
              >
                {t.colPrice}
              </th>
            </tr>
          </thead>
          {PRICE_TABLE.map((g, gi) => (
            <tbody key={g.key}>
              <tr className="bg-[#f4f4f4] text-[3.4vw] leading-[5vw] text-[#161616] lg:text-[1vw] lg:leading-[1.5vw]">
                <th
                  scope="rowgroup"
                  className="border border-[#161616]/60 px-[1vw] py-[2.6vw] text-center font-heading lg:py-[0.8vw]"
                >
                  {g.key === "transfer" ? "TRF" : "CHT"}
                </th>
                <th
                  colSpan={2}
                  scope="colgroup"
                  className="border border-[#161616]/60 px-[2.5vw] py-[2.6vw] text-left font-heading lg:px-[1vw] lg:py-[0.8vw]"
                >
                  {t.sections[g.key].title}
                </th>
              </tr>
              {t.sections[g.key].rows.map((row, i) => {
                const price = g.prices[i];
                const extra = row.value && price == null;
                const no =
                  PRICE_TABLE.slice(0, gi).reduce(
                    (n, x) => n + x.prices.length,
                    0,
                  ) +
                  i +
                  1;
                return (
                  <tr
                    key={row.label}
                    className="align-top text-[3.4vw] leading-[4.8vw] text-[#161616] lg:text-[1vw] lg:leading-[1.5vw]"
                  >
                    <td className="border border-[#161616]/60 px-[2.5vw] py-[2.8vw] text-center lg:px-[1vw] lg:py-[0.9vw]">
                      {no}
                    </td>
                    <td className="border border-[#161616]/60 px-[2.5vw] py-[2.8vw] lg:px-[1vw] lg:py-[0.9vw]">
                      {row.label}
                    </td>
                    <td
                      className={clsx(
                        "border border-[#161616]/60 px-[2.5vw] py-[2.8vw] text-right font-heading lg:px-[1vw] lg:py-[0.9vw]",
                        extra ? "italic text-[#b4532a]" : "whitespace-nowrap",
                      )}
                    >
                      {extra ? row.value : rupiah(price as number)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-[4vw] text-[3.4vw] leading-[5vw] text-[#161616]/70 lg:mt-[1.2vw] lg:text-[0.95vw] lg:leading-[1.4vw]">
        {note}
      </p>
    </div>
  );
}
