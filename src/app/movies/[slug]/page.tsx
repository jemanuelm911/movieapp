import MovieContent from "@/components/detail/MovieContent";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "NOME FILME - DATA COLAB",
  description: "Frontend Challenge - DATA COLAB",
};

export default function MovieDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p>A carregar filme...</p>}>
      <MovieContent params={params} />
    </Suspense>
  );
}
