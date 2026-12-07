import Link from "next/link";

type FooterLinkType = {
  href: string;
  text: React.ReactNode;
};

const FooterLink = ({ href, text }: FooterLinkType) => {
  return (
    <Link
      href={href}
      className="text-[20px] text-foreground hover:text-theme transition-colors duration-300"
    >
      {text}
    </Link>
  );
};

export default FooterLink;
