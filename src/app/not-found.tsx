import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";

const NotFoundPage = () => {
  const t = useTranslations("Website");

  return (
    <>
      <section>
        <Button text={t("back")} href="/" icon={ChevronLeft} />
      </section>
      <section className="pt-15">
        <div className="font-menuim text-[60px] lg:text-[80px] text-theme">
          404
        </div>
        <h2>{t("404")}</h2>
      </section>
    </>
  );
};

export default NotFoundPage;
