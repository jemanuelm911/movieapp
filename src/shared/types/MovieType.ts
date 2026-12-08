//O QUE VEM DA API
export type MovieType = {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: RatingMovie[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
};

type RatingMovie = {
  Source: string;
  Value: string;
};

//FILME TRATAR OS MEUS DADOS INTERNOS
export type MovieInternalType = {
  imdbID: string;
  title: string;
  year: string;
  runtime: string;
  actors: string;
  ratings: RatingMovie[];
  poster: string;
};

//FILME DA PESQUISA
export type MovieSearchType = {
  Title: string;
  Year: string;
  imdbID: string;
  Type?: string;
  Poster?: string;
};
