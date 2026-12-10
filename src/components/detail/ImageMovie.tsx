import { MovieInternalType } from "@/shared/types/MovieType";
import Image from "next/image";

export default async function ImageMovie(data: MovieInternalType) {
  try {
    const response = await fetch(data.poster, {
      method: "HEAD",
    });

    if (!response.ok) throw new Error();

    const contentType = response.headers.get("content-type");

    const valid = contentType?.startsWith("image/");

    if (!valid) {
      throw new Error();
    }

    console.log("Imagem válida: " + contentType);

    return (
      <Image
        src={data.poster}
        alt={data.title}
        title={data.title}
        width={280}
        height={280}
        className="rounded-3xl mx-auto lg:mr-0"
      />
    );
  } catch (error) {
    console.log("imagem do filme não é valida 1" + error);
    return;
  }
}
