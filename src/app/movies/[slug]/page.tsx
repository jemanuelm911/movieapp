import MovieContent from "@/components/detail/MovieContent";
import Loading from "@/components/ui/Loading";
import { Metadata, ResolvingMetadata } from "next";
import { Suspense } from "react";

/*
export const metadata: Metadata = {
  title: "Movie App - DATA COLAB",
  description: "Frontend Challenge - DATA COLAB",
};*/

type MetadataProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: MetadataProps): Promise<Metadata> {
  const imdbID = (await params).slug;

  // fetch post information
  const searchUrl = new URL(
    `${process.env.OMDB_API_URL}?apikey=${process.env.OMDB_API_KEY}`,
  );
  searchUrl.searchParams.set("i", imdbID);
  searchUrl.searchParams.set("type", "movie");

  const post = await fetch(searchUrl).then((res) => res.json());

  console.log(post.Response);

  if (!post.Response) {
    return {
      title: "Movie App - Movie App",
      description: "Frontend Challenge - DATA COLAB",
    };
  }

  return {
    title: `${post.Title} - Movie App`,
    description: `${post.Plot}`,
  };
}

export default function MovieDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<Loading />}>
      <MovieContent params={params} />
    </Suspense>
  );
}
