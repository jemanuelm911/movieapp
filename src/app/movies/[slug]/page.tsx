import MovieContent from "@/components/detail/MovieContent";
import Loading from "@/components/ui/Loading";
import { MetadataType } from "@/shared/types/MetaDataType";
import { Metadata } from "next";
import { Suspense } from "react";

export async function generateMetadata({
  params,
}: MetadataType): Promise<Metadata> {
  const imdbID = (await params).slug;

  // fetch post information
  const searchUrl = new URL(
    `${process.env.OMDB_API_URL}?apikey=${process.env.OMDB_API_KEY}`,
  );
  searchUrl.searchParams.set("i", imdbID);
  searchUrl.searchParams.set("type", "movie");

  const post = await fetch(searchUrl).then((res) => res.json());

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
