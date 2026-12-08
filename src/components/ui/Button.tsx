import Link from "next/link";
import { LucideIcon } from "lucide-react";

type ButtonProps = {
  text: string;
  href: string;
  icon?: LucideIcon;
  className?: string;
};

const Button = ({ text, href, icon: Icon, className = "" }: ButtonProps) => {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-[30px] bg-theme px-4.5 py-2.5 text-background  transition-colors duration-300 hover:bg-foreground hover:text-background ${className}`}
    >
      {Icon && <Icon size={30} />}
      <p>{text}</p>
    </Link>
  );
};

export default Button;
