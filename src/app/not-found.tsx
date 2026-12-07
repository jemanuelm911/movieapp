import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { ChevronLeft } from "lucide-react";

const NotFoundPage = () => {
  return (
    <>
      <section>
        <Button text="Voltar" href="/" icon={ChevronLeft} />
      </section>
      <section className="pt-15">
        <div className="font-menuim text-[60px] lg:text-[80px] text-theme">
          404
        </div>
        <h2>Página não encontrada!</h2>
      </section>
    </>
  );
};

export default NotFoundPage;
