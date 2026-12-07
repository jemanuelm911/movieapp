import Avaliacao from "@/components/detail/Avaliacao";
import Button from "@/components/ui/Button";
import { fecthMovieDetail } from "@/service/omdb";
import { ChevronLeft } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "NOME FILME - DATA COLAB",
  description: "Frontend Challenge - DATA COLAB",
};

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;

    if (!slug) {
      throw new Error("imdbID not found!");
    }

    const data = await fecthMovieDetail({ imdbID: slug });

    if (
      !data ||
      data.imdbID === undefined ||
      (Array.isArray(data) && data.length === 0) ||
      (typeof data === "object" && Object.keys(data).length === 0)
    ) {
      throw new Error("Dados recebidos inválidos [fecthMovieDetail]");
    }

    console.log(data);

    return (
      <>
        <section>
          <Button text="Voltar" href="/" icon={ChevronLeft} />
        </section>
        <section className="grid grid-cols-12 pt-15">
          <div className="order-3 lg:order-1 col-span-12 lg:col-span-8">
            <div>
              {data.title && <h1>{data.title}</h1>}
              {(data.year || data.actors || data.actors) && (
                <div className="pt-3">
                  <ul className="block space-y-1">
                    {data.year && (
                      <li>
                        <p>Ano: {data.year}</p>
                      </li>
                    )}
                    {data.runtime && (
                      <li>
                        <p>Tempo: {data.runtime}</p>
                      </li>
                    )}
                    {data.actors && (
                      <li>
                        <p>Atores: {data.actors}</p>
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
            {data.ratings && data.ratings.length > 0 && (
              <div className="pt-20 lg:pt-20">
                <h3>Avaliações</h3>
                <ul className="flex flex-col lg:flex-row items-start space-y-10 lg:space-y-0 lg:gap-25 pt-4">
                  {data.ratings.map((item, index) => (
                    <li key={index}>
                      <Avaliacao nome={item.Source} nota={item.Value} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {data.poster && (
            <>
              <div className="order-2 col-span-1"></div>
              <div className="order-1 lg:order-3 col-span-12 lg:col-span-3 pb-10 lg:pb-0">
                <Image
                  src={data.poster}
                  alt={data.title}
                  width={400}
                  height={400}
                  className="rounded-3xl mx-auto"
                />
              </div>
            </>
          )}
        </section>
      </>
    );
  } catch (error) {
    console.log(error);
    return notFound();
  }
}
