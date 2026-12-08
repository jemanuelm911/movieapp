import { ChevronLeft } from "lucide-react";
import Button from "../ui/Button";
import Avaliacao from "./Avaliacao";
import Image from "next/image";
import { notFound } from "next/navigation";
import { fecthMovieDetail } from "@/service/omdb";

export default async function MovieContent({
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
          <div className="order-2 lg:order-1 col-span-12 lg:col-span-8">
            <div>
              {data.title && (
                <h1 className="text-center lg:text-left">{data.title}</h1>
              )}
              {(data.year || data.actors || data.actors) && (
                <div className="pt-3">
                  <ul className="block space-y-1 text-center lg:text-left">
                    {data.year && (
                      <li>
                        <p>
                          <span className="font-medium">Ano:</span> {data.year}
                        </p>
                      </li>
                    )}
                    {data.runtime && (
                      <li>
                        <p>
                          <span className="font-medium">Tempo:</span>{" "}
                          {data.runtime}
                        </p>
                      </li>
                    )}
                    {data.actors && (
                      <li>
                        <p>
                          <span className="font-medium">Atores:</span>{" "}
                          {data.actors}
                        </p>
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
            {data.ratings && data.ratings.length > 0 && (
              <div className="pt-20 lg:pt-20">
                <h3 className="text-center lg:text-left">Avaliações</h3>
                <ul className="flex flex-col lg:flex-row lg:items-start space-y-10 lg:space-y-0 lg:gap-25 pt-4">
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
              <div className="order-1 lg:order-2 col-span-12 lg:col-span-4 pb-10 lg:pb-0">
                <Image
                  src={data.poster}
                  alt={data.title}
                  width={280}
                  height={280}
                  className="rounded-3xl mx-auto lg:mr-0"
                  loading="lazy"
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
