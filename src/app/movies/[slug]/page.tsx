import Avaliacao from "@/components/detail/Avaliacao";
import Button from "@/components/ui/Button";
import { ChevronLeft } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "NOME FILME - DATA COLAB",
  description: "Frontend Challenge - DATA COLAB",
};

const MovieDetailPage = () => {
  return (
    <>
      <section>
        <Button text="Voltar" href="/" icon={ChevronLeft} />
      </section>
      <section className="grid grid-cols-12 pt-15">
        <div className="order-3 lg:order-1 col-span-12 lg:col-span-8">
          <div>
            <h1>Harry Potter and the Deathly Hallows: Part 2</h1>
            <div className="pt-6.25">
              <ul className="block space-y-2.5">
                <li>
                  <p>Ano: 2011</p>
                </li>
                <li>
                  <p>Tempo: 130 min</p>
                </li>
                <li>
                  <p>Atores: Daniel Radcliffe, Emma Watson, Rupert Grint</p>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-20 lg:pt-24">
            <h3>Avaliações</h3>
            <ul className="flex flex-col lg:flex-row items-start space-y-10 lg:space-y-0 lg:gap-25 pt-8">
              <li>
                <Avaliacao nome="Internet Movie Database" nota="8.1/10" />
              </li>
              <li>
                <Avaliacao nome="Rotten Tomatoes" nota="96%" />
              </li>
              <li>
                <Avaliacao nome="Metacritic" nota="85/100" />
              </li>
            </ul>
          </div>
        </div>
        <div className="order-2 col-span-1"></div>
        <div className="order-1 lg:order-3 col-span-12 lg:col-span-3 pb-10 lg:pb-0">
          <Image
            src="/poster.jpg"
            alt="Picture of the author"
            width={400}
            height={400}
            className="rounded-3xl mx-auto"
          />
        </div>
      </section>
    </>
  );
};

export default MovieDetailPage;
