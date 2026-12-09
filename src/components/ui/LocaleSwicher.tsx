"use client";

import { Locale, useLocale } from "next-intl";

type LocaleProps = {
  changeLocaleAction: (locale: Locale) => Promise<void>;
};

const LocaleSwicher = ({ changeLocaleAction }: LocaleProps) => {
  const locale = useLocale();

  return (
    <div className="flex gap-3">
      {["pt", "en"].map((item) => (
        <button
          className={`text-md font-medium transition-colors duration-300 border border-t-transparent border-l-transparent border-r-transparent p-0.5 ${locale === item ? "text-theme pointer-events-none" : "cursor-pointer border-b-transparent hover:text-theme"}`}
          onClick={() => changeLocaleAction(item as Locale)}
          key={item}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default LocaleSwicher;
