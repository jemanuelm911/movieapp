import Logotipo from "../ui/Logotipo";
import ThemeToggle from "../ui/ThemeToggle";

const Header = () => {
  return (
    <header className="pt-10 pb-16.25">
      <div className="flex items-center">
        <div className="flex-1">
          <Logotipo />
        </div>
        <div className="flex-none">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
