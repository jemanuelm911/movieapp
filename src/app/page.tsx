import SearchContent from "@/components/home/SearchContent";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("HomePage");
  return (
    <section>
      <h1 className="text-center pb-7">{t("title")}</h1>
      <div className="max-w-169 mx-auto">
        <SearchContent />
      </div>
    </section>
  );
}
