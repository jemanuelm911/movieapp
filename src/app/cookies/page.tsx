import Button from "@/components/ui/Button";
import { ChevronLeft } from "lucide-react";
import { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Website");
  return {
    title: `${t("cookies")} - Data COLAB`,
    description: "Frontend Challenge - DATA COLAB",
  };
}

const CookiesPage = () => {
  const t = useTranslations("Website");

  return (
    <>
      <section>
        <Button text={t("back")} href="/" icon={ChevronLeft} />
      </section>
      <section className="pt-15">
        <h1>{t("cookies")}</h1>
        <p className="pt-6.25">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reiciendis
          rem possimus asperiores debitis cum quidem? Molestias autem,
          aspernatur, cumque earum illo at ipsum fugit consectetur dolor
          nesciunt voluptate. Impedit, temporibus!
        </p>
      </section>
    </>
  );
};

export default CookiesPage;
