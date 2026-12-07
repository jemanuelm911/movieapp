import Button from "@/components/ui/Button";
import { ChevronLeft } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termos e Condições - DATA COLAB",
  description: "Frontend Challenge - DATA COLAB",
};

const TermsPage = () => {
  return (
    <>
      <section>
        <Button text="Voltar" href="/" icon={ChevronLeft} />
      </section>
      <section className="pt-15">
        <h1>Termos e Condições</h1>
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

export default TermsPage;
