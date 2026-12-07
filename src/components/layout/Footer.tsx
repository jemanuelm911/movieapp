import FooterLink from "../ui/FooterLink";

const Footer = () => {
  return (
    <footer className="flex justify-center text-center gap-11">
      <FooterLink href="/terms" text="Termos e Condições" />
      <FooterLink href="/privacy" text="Política de Cookies" />
    </footer>
  );
};

export default Footer;
