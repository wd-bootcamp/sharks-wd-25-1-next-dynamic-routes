import Link from "next/link";
import { movies } from "../../lib/data";

export default function Movie() {
  const aquamanMovie = movies.find((movie) => movie.id === 297802);

  if (!aquamanMovie) {
    return null;
  }

  const { title, description, year } = aquamanMovie;

  return (
    <>
      <h1>
        {title} <small>{year}</small>
      </h1>
      <p>{description}</p>
      <Link href="/movies_static">← Back to all movies</Link>
    </>
  );
}
