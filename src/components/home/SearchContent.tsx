"use client";

import { fecthMovieSearch } from "@/service/omdb";
import { MovieSearchType } from "@/shared/types/MovieType";
import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Loading from "../ui/Loading";
import { useTranslations } from "next-intl";

export default function search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<MovieSearchType[]>([]);
  const [loading, setLoading] = useState(false);
  const [showNoResults, setShowNoResults] = useState(false);

  const t = useTranslations("HomePage");

  useEffect(() => {
    //Limpar os espacos inicio e fim
    const term = query.trim();

    //só faço a pesquisa quando a string tem mais de dois caracteres
    if (term.length < 3 || term.length > 100) {
      setResults([]);
      setLoading(false);
      setShowNoResults(false);
      return;
    }

    let ignore = false;

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        setShowNoResults(false);

        const data = await fecthMovieSearch({
          search: term,
        });

        if (ignore) return;
        setResults(data);
        setLoading(false);

        if (data.length === 0) setShowNoResults(true);
      } catch (error) {
        if (ignore) return;

        //console.log(error);
        setResults([]);
        setLoading(false);
        setShowNoResults(true);
      }
    }, 400); // só faz pedido a API a cada 0.4 milisegundos apos levantar a tecla, assim deixamos escrever mais letras para fazer chamada

    return () => {
      clearTimeout(timeout);
      ignore = true;
    };
  }, [query]);

  return (
    <>
      <div className="relative z-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search")}
          className=" border border-gray focus:outline-none py-4 px-6 sm:py-6 sm:px-8.25 rounded-[35px] w-full block"
        />
        <Search
          size={26}
          className="absolute top-0 right-7.5 bottom-0 my-auto block text-gray"
        />
      </div>

      {results.length > 0 && (
        <div className="relative z-1 border border-gray border-t-0 rounded-b-[35px] px-3.5 pt-8 pb-4 -mt-2 sm:-mt-3 ml-[8px] w-[calc(100%-16px)]">
          <ul className="block">
            {results.map((item) => (
              <li key={item.imdbID}>
                <Link
                  href={`/movies/${item.imdbID}`}
                  onClick={() => setTimeout(() => setQuery(""), 500)}
                  className="block text-foreground p-2  hover:text-white hover:bg-gray transition-colors duration-100"
                >
                  {item.Title} ({item.Year})
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {loading && (
        <div className="text-center m-4">
          <Loading classCss="justify-center" />
        </div>
      )}

      {showNoResults && loading === false && (
        <div className="text-center m-4">
          <small>
            {t("no_results")}:{" "}
            <span className="font-medium">{query.trim()}</span>
          </small>
        </div>
      )}
    </>
  );
}
