"use server";

import {
  MovieInternalType,
  MovieSearchType,
  MovieType,
} from "@/shared/types/MovieType";

function hasOmdbCredentials(): boolean {
  return Boolean(process.env.OMDB_API_URL && process.env.OMDB_API_KEY);
}

//Detalhe do filme
export async function fecthMovieDetail(params: {
  imdbID: string;
}): Promise<MovieInternalType | null> {
  if (!hasOmdbCredentials())
    throw new Error("As credênciais não estão definidos");

  const searchUrl = new URL(
    `${process.env.OMDB_API_URL}?apikey=${process.env.OMDB_API_KEY}`,
  );

  searchUrl.searchParams.set("i", params.imdbID);
  searchUrl.searchParams.set("type", "movie");

  const options: RequestInit = {
    method: "GET",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },
    next: { revalidate: 60 * 60 }, //Ficar om cache de 1 hora
  };

  return await fetch(searchUrl, options)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Pedido recusado! [fecthMovieDetail]");
      }
      return res.json();
    })
    .then((data) => {
      if (
        !data ||
        data.Response === "False" ||
        (Array.isArray(data) && data.length === 0) ||
        (typeof data === "object" && Object.keys(data).length === 0)
      ) {
        throw new Error(
          "Dados recebidos no fetch não são válidos! [fecthMovieDetail]",
        );
      }

      const item: MovieType = data;

      const imdbID = item.imdbID;
      const title = item.Title;
      const year = item.Year;
      const runtime = item.Runtime;
      const actors = item.Actors;
      const ratings = item.Ratings;
      const poster = item.Poster;

      const obj: MovieInternalType = {
        imdbID,
        title,
        year,
        runtime,
        actors,
        ratings,
        poster,
      };

      return obj;
    });
}

//Pesquisa do filme
export async function fecthMovieSearch(params: {
  search: string;
}): Promise<MovieSearchType[] | []> {
  const search = params.search.trim();
  if (search.length < 3 || search.length > 100) return [];

  if (!hasOmdbCredentials())
    throw new Error("As credênciais não estão definidos");

  const searchUrl = new URL(
    `${process.env.OMDB_API_URL}?apikey=${process.env.OMDB_API_KEY}`,
  );

  searchUrl.searchParams.set("s", search);
  searchUrl.searchParams.set("type", "movie");

  const options: RequestInit = {
    method: "GET",
    headers: {
      "Content-Type": "application/json;charset=utf-8",
    },
    next: { revalidate: 60 * 60 }, //Ficar om cache de 1 hora
  };

  return await fetch(searchUrl, options)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Pedido recusado! [fecthMovieSearch]");
      }
      return res.json();
    })
    .then((data) => {
      if (!data || data.Response === "False" || !Array.isArray(data.Search)) {
        return []; //SEM DADOS ENCONTRADOS
      }

      return ((data.Search as MovieSearchType[]) || [])
        .slice(0, 7)
        .map((item: MovieSearchType) => {
          const imdbID = item.imdbID;
          const Title = item.Title;
          const Year = item.Year;
          return {
            imdbID,
            Title,
            Year,
          };
        });
    });
}
