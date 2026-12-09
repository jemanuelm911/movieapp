import { useTranslations } from "next-intl";
import FooterLink from "../ui/FooterLink";

const Footer = () => {
  const t = useTranslations("Website");

  return (
    <footer className="flex flex-col lg:flex-row justify-center text-center space-y-4 lg:space-y-0 lg:gap-11 pt-20 pb-10">
      <FooterLink href="/terms" text={t("terms")} />
      <FooterLink href="/cookies" text={t("cookies")} />
    </footer>
  );
};

export default Footer;
