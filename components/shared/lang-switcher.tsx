import clsx from "clsx";
import type { Locale } from "@/dictionaries";

const ITEMS: { locale: Locale; label: string }[] = [
  { locale: "en", label: "EN" },
  { locale: "id", label: "ID" },
];

export default function LangSwitcher({
  lang,
  label,
  className,
  paths,
}: {
  lang: Locale;
  label: string;
  className?: string;
  paths?: Record<Locale, string>;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={clsx(
        "flex items-center gap-[2vw] text-[3.4vw] leading-none lg:gap-[0.6vw] lg:text-[0.95vw]",
        className,
      )}
    >
      {ITEMS.map((item, i) => (
        <span
          key={item.locale}
          className="flex items-center gap-[2vw] lg:gap-[0.6vw]"
        >
          {i > 0 && <span className="text-[#161616]/30">/</span>}
          <a
            href={paths?.[item.locale] ?? `/${item.locale}`}
            hrefLang={item.locale}
            lang={item.locale}
            aria-current={item.locale === lang ? "true" : undefined}
            className={clsx(
              "transition-colors hover:text-[#b4532a]",
              item.locale === lang ? "text-[#b4532a]" : "text-[#161616]",
            )}
          >
            {item.label}
          </a>
        </span>
      ))}
    </div>
  );
}
