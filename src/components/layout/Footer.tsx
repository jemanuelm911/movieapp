import FooterLink from "../ui/FooterLink";

const Footer = () => {
  return (
    <footer className="flex flex-col lg:flex-row justify-center text-center space-y-4 lg:space-y-0 lg:gap-11 pt-20 pb-10">
      <FooterLink href="/terms" text="Termos e Condições" />
      <FooterLink href="/cookies" text="Política de Cookies" />
    </footer>
  );
};

export default Footer;
