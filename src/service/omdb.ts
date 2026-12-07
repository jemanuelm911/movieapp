import { MovieInternalType, MovieType } from "@/shared/types/MovieType";

function hasTmdbCredentials(): boolean {
  return Boolean(process.env.OMDB_API_URL && process.env.OMDB_API_KEY);
}

//Detalhe do filme
export async function fecthMovieDetail(params: {
  imdbID: string;
}): Promise<MovieInternalType | null> {
  if (!hasTmdbCredentials())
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
