import { ChevronLeft } from "lucide-react";
import Button from "../ui/Button";
import Avaliacao from "./Avaliacao";
import Image from "next/image";
import { notFound } from "next/navigation";
import { fecthMovieDetail } from "@/service/omdb";
import { getTranslations } from "next-intl/server";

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

    const t = await getTranslations("DetailMovie"); //expressoes
    const w = await getTranslations("Website"); //expressoes

    //Por vezes a imagem retorna N/A ou vazio
    const FALLBACK_IMG = "/img404.jpg";
    const imgMovie =
      !data.poster ||
      data.poster.trim() === "" ||
      data.poster.toUpperCase() === "N/A"
        ? FALLBACK_IMG
        : data.poster;

    return (
      <>
        <section>
          <Button text={w("back")} href="/" icon={ChevronLeft} />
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
                          <span className="font-medium">{t("year")}:</span>{" "}
                          {data.year}
                        </p>
                      </li>
                    )}
                    {data.runtime && (
                      <li>
                        <p>
                          <span className="font-medium">{t("time")}:</span>{" "}
                          {data.runtime}
                        </p>
                      </li>
                    )}
                    {data.actors && (
                      <li>
                        <p>
                          <span className="font-medium">{t("actors")}:</span>{" "}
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
                <h3 className="text-center lg:text-left">{t("reviews")}</h3>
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
                  src={imgMovie}
                  alt={data.title}
                  width={280}
                  height={280}
                  className="rounded-3xl mx-auto lg:mr-0"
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
