import { Locale } from "next-intl";
import LocaleSwicher from "../ui/LocaleSwicher";
import Logotipo from "../ui/Logotipo";
import ThemeToggle from "../ui/ThemeToggle";
import { cookies } from "next/headers";

const Header = () => {
  async function changeLocaleAction(locale: Locale) {
    "use server";
    const cookieStore = await cookies();
    cookieStore.set("locale", locale);
    //console.log(locale);
  }

  return (
    <header className="pt-10 pb-16.25">
      <div className="flex items-center gap-5">
        <div className="flex-1">
          <Logotipo />
        </div>
        <div className="flex-none">
          <LocaleSwicher changeLocaleAction={changeLocaleAction} />
        </div>
        <div className="flex-none">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
